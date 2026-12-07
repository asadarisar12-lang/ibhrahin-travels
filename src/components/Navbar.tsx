import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, MessageCircle, X } from "lucide-react";
import { AGENCY_CONFIG, buildWhatsAppUrl } from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Umrah Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#D4A94E]/18 bg-[#0A0A0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          data-sound-handled="true"
          onClick={() => soundEngine.play("soft")}
          className="font-display text-xl font-semibold tracking-tight text-[#E6C578] transition-colors hover:text-[#F5E1A4] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {AGENCY_CONFIG.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-sound-handled="true"
              onClick={() => soundEngine.play("soft")}
              className="relative py-1 text-sm font-medium text-[#DDD6C8] transition-colors duration-150 hover:text-[#E6C578] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4A94E] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-sound-handled="true"
            onClick={() => soundEngine.play("chime")}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A94E] px-4 py-2 text-sm font-semibold text-[#0A0A0C] transition-all duration-150 hover:bg-[#E2BA64] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            data-sound-handled="true"
            onClick={() => {
              soundEngine.play("tap");
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4A94E]/25 text-[#E6C578] transition-colors hover:bg-[#D4A94E]/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#D4A94E]/20 bg-[#111114] px-4 pb-4 pt-2 shadow-2xl md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#D4A94E]/10">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-sound-handled="true"
                  onClick={() => {
                    soundEngine.play("soft");
                    setMobileOpen(false);
                  }}
                  className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-[#F5F0E6] transition-colors hover:text-[#E6C578]"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
