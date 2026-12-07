/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { CinematicHero } from "./components/CinematicHero";
import { ContactAndFooter } from "./components/ContactAndFooter";
import { Navbar } from "./components/Navbar";
import { QuoteEnquiryModal } from "./components/QuoteEnquiryModal";
import { ServicesAndAbout } from "./components/ServicesAndAbout";
import { TravelGuideSection } from "./components/TravelGuideSection";
import { TrustAndPackages } from "./components/TrustAndPackages";
import { UmrahPackage } from "./data/agencyContent";
import { soundEngine } from "./utils/soundEffects";

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<UmrahPackage | null>(
    null
  );
  const [soundMuted, setSoundMuted] = useState(false);

  // Global tactile click feedback on any interactive control not explicitly handling its own chime
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button, a, [role="tab"], select'
      ) as HTMLElement | null;
      if (!interactive) return;
      if (interactive.dataset.soundHandled === "true") return;
      soundEngine.play("tap");
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  const handleEnquirePackage = (pkg: UmrahPackage) => {
    setSelectedPackage(pkg);
    setEnquiryOpen(true);
  };

  const handleOpenGeneralEnquiry = () => {
    setSelectedPackage(null);
    setEnquiryOpen(true);
  };

  const handleToggleSound = () => {
    const nextMuted = soundEngine.toggleMute();
    setSoundMuted(nextMuted);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0C] text-[#F5F0E6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#D4A94E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0A0C]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <CinematicHero />
          <TrustAndPackages onEnquirePackage={handleEnquirePackage} />
          <ServicesAndAbout onOpenGeneralEnquiry={handleOpenGeneralEnquiry} />
          <TravelGuideSection />
          <ContactAndFooter onOpenGeneralEnquiry={handleOpenGeneralEnquiry} />
        </main>

        {/* Discreet Sound Feedback Toggle */}
        <button
          type="button"
          data-sound-handled="true"
          onClick={handleToggleSound}
          aria-pressed={!soundMuted}
          aria-label={soundMuted ? "Unmute click sounds" : "Mute click sounds"}
          className="fixed bottom-4 right-4 z-40 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4A94E]/35 bg-[#121216]/95 px-3.5 py-2 text-xs font-medium text-[#E6C578] shadow-lg transition-colors hover:border-[#D4A94E] hover:bg-[#1B1A1E]"
        >
          {soundMuted ? (
            <>
              <VolumeX className="h-4 w-4 text-[#B8AF9E]" aria-hidden="true" />
              <span className="hidden sm:inline">Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-[#D4A94E]" aria-hidden="true" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          )}
        </button>

        <QuoteEnquiryModal
          isOpen={enquiryOpen}
          selectedPackage={selectedPackage}
          onClose={() => setEnquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
