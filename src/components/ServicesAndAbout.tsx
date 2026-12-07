import React from "react";
import { motion } from "motion/react";
import { MessageSquareQuote } from "lucide-react";
import {
  AGENCY_CONFIG,
  AGENCY_SERVICES,
  APPROVED_REVIEWS,
  WHY_CHOOSE_US,
} from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";
import { GeometricDivider, GeometricPatternBackdrop } from "./GeometricMotif";

interface ServicesAndAboutProps {
  onOpenGeneralEnquiry: () => void;
}

export const ServicesAndAbout: React.FC<ServicesAndAboutProps> = ({
  onOpenGeneralEnquiry,
}) => {
  return (
    <>
      {/* Services Directory */}
      <section
        id="services"
        className="border-t border-[#D4A94E]/15 bg-[#111114] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
              Travel &amp; Pilgrimage Services
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl lg:text-5xl"
              style={{ textWrap: "balance" }}
            >
              Every Arrangement Coordinated Under One Roof
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8AF9E]">
              From individual visa paperwork to complete group Umrah and
              international itineraries, we assist travelers across Mirpurkhas
              with steady, practical support.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AGENCY_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(idx * 0.06, 0.36),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`flex flex-col justify-between rounded-xl border border-[#D4A94E]/18 p-6 transition-colors duration-200 hover:border-[#D4A94E]/50 ${
                  idx === 0
                    ? "bg-[#1A1814] sm:col-span-2 lg:col-span-2"
                    : "bg-[#16161A]"
                }`}
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#D4A94E] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F5F0E6]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#DDD6C8]">
                    {service.summary}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#D4A94E]/14 pt-3 text-xs leading-relaxed text-[#B8AF9E]">
                  {service.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & About Split */}
      <section
        id="about"
        className="relative overflow-hidden border-t border-[#D4A94E]/15 bg-[#070709] py-16 text-[#F5F0E6] sm:py-24"
      >
        <GeometricPatternBackdrop className="absolute inset-0 text-[#D4A94E]/[0.045]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* About Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
                About {AGENCY_CONFIG.name}
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl"
                style={{ textWrap: "balance" }}
              >
                {AGENCY_CONFIG.about.heading}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D4CCC0]">
                {AGENCY_CONFIG.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#D4A94E]/20 pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#E6C578]">
                  Mirpurkhas Office · Est. {AGENCY_CONFIG.operatingSince}
                </p>
                <p className="mt-1.5 text-sm text-[#D4CCC0]">
                  {AGENCY_CONFIG.address}
                </p>
                <button
                  type="button"
                  data-sound-handled="true"
                  onClick={() => {
                    soundEngine.play("chime");
                    onOpenGeneralEnquiry();
                  }}
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4A94E] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-all duration-150 hover:bg-[#E2BA64] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  Speak With Our Team
                </button>
              </div>
            </motion.div>

            {/* Why Choose Us */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
                Why Choose Us
              </p>
              <div className="mt-5 space-y-4">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-xl border border-[#D4A94E]/18 bg-[#141418] p-6 transition-colors hover:border-[#D4A94E]/40"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[#D4A94E] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#F5F0E6]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8AF9E]">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approved Client Reviews / Honest Awaiting-Reviews Placeholder */}
      <section
        id="reviews"
        aria-label="Client testimonials"
        className="bg-[#0A0A0C] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <GeometricDivider className="mb-12" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A94E]">
                Traveler Reflections
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl">
                Client Reviews
              </h2>
            </div>
            <p className="text-sm text-[#B8AF9E]">
              Only reviews verified and approved by {AGENCY_CONFIG.name} are
              published here.
            </p>
          </motion.div>

          {APPROVED_REVIEWS.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {APPROVED_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="rounded-xl border border-[#D4A94E]/20 bg-[#16161A] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#DDD6C8]">
                    “{review.quote}”
                  </p>
                  <footer className="mt-4 text-xs font-medium text-[#E6C578]">
                    {review.author} · {review.city}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 rounded-2xl border border-dashed border-[#D4A94E]/30 bg-[#121216] p-8 text-center sm:p-10"
            >
              <MessageSquareQuote
                className="mx-auto h-7 w-7 text-[#D4A94E]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F0E6]">
                Agency-Approved Reviews Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#B8AF9E]">
                This space is reserved exclusively for genuine testimonials
                approved for publication by {AGENCY_CONFIG.name}. No placeholder
                ratings or unverified quotes are displayed.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};
