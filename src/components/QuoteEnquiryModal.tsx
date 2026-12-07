import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, MessageCircle, Phone, X } from "lucide-react";
import {
  AGENCY_CONFIG,
  buildWhatsAppUrl,
  UMRAH_PACKAGES,
  UmrahPackage,
} from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";

interface QuoteEnquiryModalProps {
  isOpen: boolean;
  selectedPackage: UmrahPackage | null;
  onClose: () => void;
}

export const QuoteEnquiryModal: React.FC<QuoteEnquiryModalProps> = ({
  isOpen,
  selectedPackage,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [packageTitle, setPackageTitle] = useState(
    selectedPackage?.title ?? "Custom Umrah / Travel Enquiry"
  );
  const [travelMonth, setTravelMonth] = useState("");
  const [travelersCount, setTravelersCount] = useState("2");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPackageTitle(
      selectedPackage?.title ?? "General Umrah or Travel Arrangement"
    );
  }, [selectedPackage]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        soundEngine.play("tap");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const summaryText = [
    `Assalam-o-Alaikum ${AGENCY_CONFIG.name},`,
    `I would like to request a current quote and availability confirmation:`,
    `- Enquiry: ${packageTitle}`,
    name.trim() ? `- Name: ${name.trim()}` : null,
    phone.trim() ? `- Phone: ${phone.trim()}` : null,
    travelMonth.trim() ? `- Preferred Month: ${travelMonth.trim()}` : null,
    travelersCount ? `- Travelers: ${travelersCount}` : null,
    notes.trim() ? `- Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppUrl(summaryText);

  const handleCopySummary = async () => {
    soundEngine.play("chime");
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              soundEngine.play("tap");
              onClose();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#D4A94E]/35 bg-[#141418] p-6 text-[#F5F0E6] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
                  Request Current Quote
                </p>
                <h2
                  id="quote-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#F5F0E6] sm:text-3xl"
                >
                  Enquire With Our Mirpurkhas Office
                </h2>
              </div>

              <button
                type="button"
                data-sound-handled="true"
                onClick={() => {
                  soundEngine.play("tap");
                  onClose();
                }}
                aria-label="Close enquiry modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] text-[#E6C578] transition-colors hover:border-[#D4A94E]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#B8AF9E]">
              Fill in your preferences below to open a pre-filled WhatsApp
              enquiry with our team, or call us directly during office hours.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="enquiry-package"
                  className="block text-xs font-semibold text-[#EAE3D5]"
                >
                  Package or Service
                </label>
                <select
                  id="enquiry-package"
                  value={packageTitle}
                  onChange={(e) => setPackageTitle(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 text-sm text-[#F5F0E6]"
                >
                  {UMRAH_PACKAGES.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title} ({p.duration})
                    </option>
                  ))}
                  <option value="General Umrah or Travel Arrangement">
                    General Umrah or Travel Arrangement
                  </option>
                  <option value="Visa Assistance / Air Ticketing">
                    Visa Assistance / Air Ticketing
                  </option>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold text-[#EAE3D5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Muhammad Tariq"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 text-sm text-[#F5F0E6] placeholder:text-[#787062]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold text-[#EAE3D5]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 03XX XXXXXXX"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 text-sm text-[#F5F0E6] placeholder:text-[#787062]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-month"
                    className="block text-xs font-semibold text-[#EAE3D5]"
                  >
                    Preferred Travel Month
                  </label>
                  <input
                    id="enquiry-month"
                    type="text"
                    value={travelMonth}
                    onChange={(e) => setTravelMonth(e.target.value)}
                    placeholder="e.g. Sha'ban / Ramadan"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 text-sm text-[#F5F0E6] placeholder:text-[#787062]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-travelers"
                    className="block text-xs font-semibold text-[#EAE3D5]"
                  >
                    Number of Travelers
                  </label>
                  <input
                    id="enquiry-travelers"
                    type="number"
                    min={1}
                    max={40}
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 font-mono text-sm tabular-nums text-[#F5F0E6]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-xs font-semibold text-[#EAE3D5]"
                >
                  Notes (Room preference, elders, departure city)
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional details for our travel desk..."
                  className="mt-1.5 w-full rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-3 py-2 text-sm text-[#F5F0E6] placeholder:text-[#787062]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-sound-handled="true"
                onClick={() => soundEngine.play("chime")}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4A94E] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-all hover:bg-[#E2BA64] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Quote Request on WhatsApp</span>
              </a>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <a
                  href={AGENCY_CONFIG.phonePrimary.href}
                  data-sound-handled="true"
                  onClick={() => soundEngine.play("tap")}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-4 py-2 text-xs font-semibold text-[#EAE3D5] transition-colors hover:border-[#D4A94E]"
                >
                  <Phone
                    className="h-3.5 w-3.5 text-[#D4A94E]"
                    aria-hidden="true"
                  />
                  <span>Call {AGENCY_CONFIG.phonePrimary.display}</span>
                </a>

                <button
                  type="button"
                  data-sound-handled="true"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#D4A94E]/25 bg-[#0D0D10] px-4 py-2 text-xs font-semibold text-[#EAE3D5] transition-colors hover:border-[#D4A94E]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#D4A94E]"
                        aria-hidden="true"
                      />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#D4A94E]"
                        aria-hidden="true"
                      />
                      <span>Copy Enquiry Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
