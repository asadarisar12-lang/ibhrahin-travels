import React from "react";
import { motion } from "motion/react";
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import {
  AGENCY_CONFIG,
  AGENCY_SERVICES,
  buildWhatsAppUrl,
} from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";

interface ContactAndFooterProps {
  onOpenGeneralEnquiry: () => void;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  onOpenGeneralEnquiry,
}) => {
  return (
    <>
      {/* Contact & Mirpurkhas Location */}
      <section
        id="contact"
        className="border-t border-[#D4A94E]/15 bg-[#0A0A0C] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
                  Visit or Call Us
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl"
                  style={{ textWrap: "balance" }}
                >
                  Ebrahim Travel &amp; Tours, Mirpurkhas
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#B8AF9E]">
                  Visit our office in New Town, Mirpurkhas, call either phone
                  line during business hours, or message us on WhatsApp to
                  request a current Umrah or travel quote.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sound-handled="true"
                  onClick={() => soundEngine.play("chime")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4A94E] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-all hover:bg-[#E2BA64] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  type="button"
                  data-sound-handled="true"
                  onClick={() => {
                    soundEngine.play("chime");
                    onOpenGeneralEnquiry();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4A94E]/35 bg-[#16161A] px-5 py-2.5 text-sm font-semibold text-[#E6C578] transition-colors hover:border-[#D4A94E] whitespace-nowrap shrink-0"
                >
                  Open Quote Enquiry Form
                </button>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-[#D4A94E]/18 bg-[#16161A] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Office Address</span>
                  </div>
                  <p className="mt-3 text-base font-medium leading-relaxed text-[#F5F0E6]">
                    {AGENCY_CONFIG.address}
                  </p>
                </div>

                <a
                  href={AGENCY_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sound-handled="true"
                  onClick={() => soundEngine.play("tap")}
                  className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#E6C578] underline-offset-4 hover:underline"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Open Map Directions</span>
                </a>
              </motion.div>

              {/* Business Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-[#D4A94E]/18 bg-[#16161A] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Business Hours</span>
                  </div>
                  <p className="mt-3 text-base font-medium text-[#F5F0E6]">
                    {AGENCY_CONFIG.hours.openDays}
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#E6C578] tabular-nums">
                    {AGENCY_CONFIG.hours.openTime}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#D4A94E]/14 pt-3 text-sm font-medium text-[#B8AF9E]">
                  {AGENCY_CONFIG.hours.closedDay}
                </p>
              </motion.div>

              {/* Phone & WhatsApp Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-4 rounded-2xl border border-[#D4A94E]/18 bg-[#16161A] p-6 sm:col-span-2 sm:grid-cols-2"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Office Telephone</span>
                  </div>
                  <a
                    href={AGENCY_CONFIG.phonePrimary.href}
                    data-sound-handled="true"
                    onClick={() => soundEngine.play("tap")}
                    className="mt-2 inline-flex min-h-[40px] items-center font-mono text-lg font-semibold text-[#F5F0E6] tabular-nums underline-offset-4 hover:text-[#E6C578] hover:underline"
                  >
                    {AGENCY_CONFIG.phonePrimary.display}
                  </a>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Mobile &amp; WhatsApp</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={AGENCY_CONFIG.phoneWhatsApp.href}
                      data-sound-handled="true"
                      onClick={() => soundEngine.play("tap")}
                      className="inline-flex min-h-[40px] items-center font-mono text-lg font-semibold text-[#F5F0E6] tabular-nums underline-offset-4 hover:text-[#E6C578] hover:underline"
                    >
                      {AGENCY_CONFIG.phoneWhatsApp.display}
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-sound-handled="true"
                      onClick={() => soundEngine.play("chime")}
                      className="text-xs font-semibold text-[#D4A94E] underline underline-offset-4 hover:text-[#F5E1A4]"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#D4A94E]/18 bg-[#060608] py-14 text-[#DDD6C8]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-display text-2xl font-semibold text-[#E6C578]">
                {AGENCY_CONFIG.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B8AF9E]">
                Umrah and travel arrangements from Mirpurkhas, Pakistan,
                operating since {AGENCY_CONFIG.operatingSince}.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#8E8677]">
                {AGENCY_CONFIG.footerDisclaimer}
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#E6C578]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#E6C578]">
                    Umrah Packages
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E6C578]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#travel-guide" className="hover:text-[#E6C578]">
                    Travel Guide
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E6C578]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E6C578]">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                Services
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#B8AF9E]">
                {AGENCY_SERVICES.map((s) => (
                  <li key={s.id}>{s.title}</li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A94E]">
                Contact
              </p>
              <div className="mt-3 space-y-2 text-sm text-[#B8AF9E]">
                <p>{AGENCY_CONFIG.address}</p>
                <p>
                  <a
                    href={AGENCY_CONFIG.phonePrimary.href}
                    className="font-mono tabular-nums hover:text-[#E6C578]"
                  >
                    {AGENCY_CONFIG.phonePrimary.display}
                  </a>
                </p>
                <p>
                  <a
                    href={AGENCY_CONFIG.phoneWhatsApp.href}
                    className="font-mono tabular-nums hover:text-[#E6C578]"
                  >
                    {AGENCY_CONFIG.phoneWhatsApp.display}
                  </a>
                </p>
                <p className="text-xs text-[#8E8677]">
                  {AGENCY_CONFIG.hours.fullSummary}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#D4A94E]/14 pt-6 text-xs text-[#8E8677] sm:flex sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {AGENCY_CONFIG.name}. All rights
              reserved.
            </p>
            <p className="mt-2 sm:mt-0">
              Package details and prices are subject to change until confirmed.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
