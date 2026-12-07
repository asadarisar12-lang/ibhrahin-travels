import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Loader2, MapPin, Search } from "lucide-react";
import { soundEngine } from "../utils/soundEffects";

type GuideMode = "search" | "maps";

interface GroundedLink {
  title: string;
  uri: string;
  snippet?: string;
}

const PRESET_PROMPTS: Record<GuideMode, { label: string; query: string }[]> = {
  search: [
    {
      label: "Makkah & Madinah Weather",
      query:
        "Current weather outlook and packing tips for Umrah pilgrims visiting Makkah and Madinah",
    },
    {
      label: "Umrah Visa & Nusuk Guidance",
      query:
        "Latest Saudi Umrah visa and Nusuk permit guidelines for travelers from Pakistan",
    },
    {
      label: "Packing & Ihram Essentials",
      query:
        "Essential packing checklist for elderly and family Umrah pilgrims departing Pakistan",
    },
  ],
  maps: [
    {
      label: "Ziyarat Landmarks in Makkah",
      query:
        "Key Ziyarat historical landmarks near Masjid al-Haram in Makkah with approximate distances",
    },
    {
      label: "Madinah Ziyarat Sites",
      query:
        "Important Ziyarat places to visit around Al-Masjid an-Nabawi in Madinah",
    },
    {
      label: "Our Mirpurkhas Area",
      query:
        "Zainab Eye Hospital in New Town, Mirpurkhas, Sindh, Pakistan and nearby landmarks",
    },
  ],
};

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={i} className="h-2" />;
    }
    if (trimmed.startsWith("### ") || trimmed.startsWith("## ")) {
      return (
        <h4
          key={i}
          className="mt-3 font-display text-xl font-semibold text-[#E6C578]"
        >
          {trimmed.replace(/^#{2,3}\s+/, "")}
        </h4>
      );
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return (
        <li
          key={i}
          className="ml-4 list-disc text-sm leading-relaxed text-[#DDD6C8]"
        >
          {trimmed.slice(2).replace(/\*\*/g, "")}
        </li>
      );
    }
    return (
      <p key={i} className="text-sm leading-relaxed text-[#DDD6C8]">
        {trimmed.replace(/\*\*/g, "")}
      </p>
    );
  });
}

export const TravelGuideSection: React.FC = () => {
  const [mode, setMode] = useState<GuideMode>("search");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [links, setLinks] = useState<GroundedLink[]>([]);
  const [activeQueryLabel, setActiveQueryLabel] = useState<string | null>(null);

  const runQuery = async (promptText: string, targetMode: GuideMode) => {
    const clean = promptText.trim();
    if (!clean) return;

    setLoading(true);
    setError(null);
    setActiveQueryLabel(clean);

    try {
      let latLng: { latitude: number; longitude: number } | undefined;

      if (targetMode === "maps" && "geolocation" in navigator) {
        latLng = await new Promise((resolve) => {
          navigator.geolocation.getCurrentPosition(
            (pos) =>
              resolve({
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
              }),
            () => resolve(undefined),
            { timeout: 2500, maximumAge: 60000 }
          );
        });
      }

      const endpoint =
        targetMode === "search"
          ? "/api/travel-guide/search"
          : "/api/travel-guide/places";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          targetMode === "maps" && latLng
            ? { query: clean, latLng }
            : { query: clean }
        ),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to fetch live travel guidance.");
      }

      setAnswer(data.answer || "");
      setLinks(
        targetMode === "search" ? data.sources || [] : data.places || []
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the travel guide right now."
      );
      setAnswer(null);
      setLinks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.play("chime");
    runQuery(query, mode);
  };

  return (
    <section
      id="travel-guide"
      aria-label="Live Umrah and Ziyarat Travel Guide"
      className="border-t border-[#D4A94E]/15 bg-[#111114] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
              Umrah &amp; Ziyarat Travel Guide
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Live Travel Updates &amp; Sanctuary Places
            </h2>
          </div>

          {/* Mode Switcher */}
          <div
            role="tablist"
            aria-label="Travel guide lookup mode"
            className="inline-flex self-start rounded-lg border border-[#D4A94E]/22 bg-[#0A0A0C] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "search"}
              data-sound-handled="true"
              onClick={() => {
                soundEngine.play("soft");
                setMode("search");
                setError(null);
              }}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                mode === "search"
                  ? "bg-[#D4A94E] text-[#0A0A0C]"
                  : "text-[#DDD6C8] hover:text-[#E6C578]"
              }`}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search Updates</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "maps"}
              data-sound-handled="true"
              onClick={() => {
                soundEngine.play("soft");
                setMode("maps");
                setError(null);
              }}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                mode === "maps"
                  ? "bg-[#D4A94E] text-[#0A0A0C]"
                  : "text-[#DDD6C8] hover:text-[#E6C578]"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ziyarat &amp; Places</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl border border-[#D4A94E]/20 bg-[#16161A] p-6 shadow-xl shadow-black/40 sm:p-8"
        >
          {/* Quick Topics */}
          <div className="flex flex-wrap gap-2">
            {PRESET_PROMPTS[mode].map((preset) => (
              <button
                key={preset.label}
                type="button"
                data-sound-handled="true"
                onClick={() => {
                  soundEngine.play("tap");
                  setQuery(preset.query);
                  runQuery(preset.query, mode);
                }}
                disabled={loading}
                className="min-h-[38px] rounded-lg border border-[#D4A94E]/22 bg-[#0D0D10] px-3.5 py-1.5 text-xs font-medium text-[#EAE3D5] transition-colors hover:border-[#D4A94E] hover:text-[#E6C578] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-5 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="travel-guide-input" className="sr-only">
              Ask a travel, visa, weather, or Ziyarat question
            </label>
            <input
              id="travel-guide-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === "search"
                  ? "Ask about current Makkah weather, Umrah visa steps, or travel prep..."
                  : "Ask about Ziyarat sites, Masjid al-Haram proximity, or Mirpurkhas directions..."
              }
              className="min-h-[44px] flex-1 rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-4 py-2.5 text-sm text-[#F5F0E6] placeholder:text-[#8E8677] focus:border-[#D4A94E] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4A94E] px-6 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-all hover:bg-[#E2BA64] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Looking up...</span>
                </>
              ) : (
                <span>
                  {mode === "search" ? "Check Live Info" : "Find Places"}
                </span>
              )}
            </button>
          </form>

          {/* Response Area */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                role="alert"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-6 rounded-xl border border-[#D4A94E]/40 bg-[#241B0D] p-4 text-sm text-[#F5E1A4]"
              >
                {error}
              </motion.div>
            )}

            {!loading && !error && answer && (
              <motion.div
                key="answer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 border-t border-[#D4A94E]/15 pt-6"
              >
                {activeQueryLabel && (
                  <p className="mb-3 text-xs font-medium text-[#B8AF9E]">
                    Showing {mode === "search" ? "Google Search" : "Google Maps"}{" "}
                    grounded summary for: {activeQueryLabel}
                  </p>
                )}
                <div className="space-y-1.5">{renderFormattedText(answer)}</div>

                {links.length > 0 && (
                  <div className="mt-6 border-t border-[#D4A94E]/15 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AF9E]">
                      {mode === "search"
                        ? "Verified Web Sources"
                        : "Google Maps Locations"}
                    </p>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {links.map((item) => (
                        <li key={item.uri}>
                          <a
                            href={item.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-sound-handled="true"
                            onClick={() => soundEngine.play("tap")}
                            className="flex items-start justify-between gap-2 rounded-lg border border-[#D4A94E]/20 bg-[#0D0D10] px-3.5 py-2.5 text-xs font-medium text-[#E6C578] transition-colors hover:border-[#D4A94E] hover:bg-[#191712]"
                          >
                            <span className="line-clamp-2">{item.title}</span>
                            <ExternalLink
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!loading && !error && !answer && (
            <p className="mt-5 text-xs text-[#B8AF9E]">
              Select a topic above or ask a question to view live web or Google
              Maps grounded details. For exact Umrah dates and fares, please
              confirm directly with our Mirpurkhas office.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
