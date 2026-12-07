import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

interface GroundedLink {
  title: string;
  uri: string;
  snippet?: string;
}

function sanitizeQuery(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.trim().slice(0, 400);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // Live Google Search Grounding for Umrah rules, weather, and travel preparation
  app.post("/api/travel-guide/search", async (req, res) => {
    const query = sanitizeQuery(req.body?.query);
    if (!query) {
      res.status(400).json({ error: "Please enter a travel question." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Live travel search is unavailable because the server API key is not configured.",
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Traveler question from Mirpurkhas, Pakistan: ${query}`,
        config: {
          systemInstruction:
            "You are a concise, factual Umrah and international travel reference assistant for visitors planning travel from Mirpurkhas, Pakistan. Provide clear, calm, well-structured guidance using Markdown headings or short bullet points. Never invent package prices, airline seat availability, or agency guarantees; remind travelers to confirm current visa rules and bookings directly with Ebrahim Travel & Tours.",
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const seen = new Set<string>();
      const sources: GroundedLink[] = [];

      for (const chunk of chunks) {
        const web = (chunk as { web?: { uri?: string; title?: string } }).web;
        if (web?.uri && !seen.has(web.uri)) {
          seen.add(web.uri);
          sources.push({
            title: web.title || web.uri,
            uri: web.uri,
          });
        }
      }

      res.json({
        answer: response.text ?? "No details were returned for this query.",
        sources,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch grounded search data.";
      console.error("[travel-guide/search]", message);
      res.status(502).json({ error: message });
    }
  });

  // Live Google Maps Grounding for Ziyarat sites, Haram proximity, and Mirpurkhas directions
  app.post("/api/travel-guide/places", async (req, res) => {
    const query = sanitizeQuery(req.body?.query);
    if (!query) {
      res.status(400).json({ error: "Please enter a place or Ziyarat question." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Live Maps place lookup is unavailable because the server API key is not configured.",
      });
      return;
    }

    const rawLat = req.body?.latLng?.latitude;
    const rawLng = req.body?.latLng?.longitude;
    const hasClientCoords =
      typeof rawLat === "number" &&
      Number.isFinite(rawLat) &&
      typeof rawLng === "number" &&
      Number.isFinite(rawLng);

    const lowerQ = query.toLowerCase();
    const defaultCoords = lowerQ.includes("mirpurkhas")
      ? { latitude: 25.5276, longitude: 69.0159 }
      : lowerQ.includes("madinah") || lowerQ.includes("nabawi")
        ? { latitude: 24.4672, longitude: 39.6111 }
        : { latitude: 21.4225, longitude: 39.8262 };

    const latLng = hasClientCoords
      ? { latitude: rawLat, longitude: rawLng }
      : defaultCoords;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: query,
        config: {
          systemInstruction:
            "You are a respectful Ziyarat and destination place guide for Umrah pilgrims and travelers. Summarize accurate location context, distances, and visiting tips clearly in Markdown. Do not invent private agency hotel contracts.",
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng,
            },
          },
        },
      });

      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const seen = new Set<string>();
      const places: GroundedLink[] = [];

      for (const chunk of chunks) {
        const maps = (
          chunk as {
            maps?: {
              uri?: string;
              title?: string;
              placeAnswerSources?: {
                reviewSnippets?: Array<{ content?: string }>;
              };
            };
          }
        ).maps;

        if (maps?.uri && !seen.has(maps.uri)) {
          seen.add(maps.uri);
          const snippet = maps.placeAnswerSources?.reviewSnippets?.[0]?.content;
          places.push({
            title: maps.title || "View on Google Maps",
            uri: maps.uri,
            ...(snippet ? { snippet } : {}),
          });
        }
      }

      res.json({
        answer: response.text ?? "No place details were returned for this query.",
        places,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch grounded Maps data.";
      console.error("[travel-guide/places]", message);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
