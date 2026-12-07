import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Info } from "lucide-react";
import {
  TRUST_HIGHLIGHTS,
  UMRAH_PACKAGES,
  UmrahPackage,
} from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";
import { GeometricDivider } from "./GeometricMotif";

interface TrustAndPackagesProps {
  onEnquirePackage: (pkg: UmrahPackage) => void;
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const PerspectiveTiltCard: React.FC<TiltCardProps> = ({
  children,
  className = "",
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      className="perspective-card-wrap h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`perspective-card-inner h-full ${className}`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const TrustAndPackages: React.FC<TrustAndPackagesProps> = ({
  onEnquirePackage,
}) => {
  return (
    <>
      {/* Trust Highlights Strip */}
      <section
        aria-label="Agency commitments"
        className="border-y border-[#D4A94E]/15 bg-[#111114] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col border-t border-[#D4A94E]/30 pt-5"
              >
                <span className="font-mono text-xs font-medium text-[#D4A94E] tabular-nums">
                  {item.index}
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F0E6]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B8AF9E]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Umrah Packages */}
      <section id="packages" className="bg-[#0A0A0C] py-16 sm:py-24">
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
                Featured Umrah Packages
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl lg:text-5xl"
                style={{ textWrap: "balance" }}
              >
                Thoughtful Umrah Itineraries from Mirpurkhas
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#B8AF9E]">
              Indicative sample PKR ranges are provided for general orientation
              only and remain subject to confirmation based on travel dates,
              flight fares, and hotel availability.
            </p>
          </motion.div>

          <GeometricDivider className="my-10" />

          <div className="grid gap-6 lg:grid-cols-3">
            {UMRAH_PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <PerspectiveTiltCard className="flex flex-col justify-between rounded-2xl border border-[#D4A94E]/20 bg-[#16161A] p-6 shadow-xl shadow-black/40 hover:border-[#D4A94E]/55 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#B8AF9E]">
                      <span className="font-semibold text-[#E6C578]">
                        {pkg.tierLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{pkg.duration}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F0E6] sm:text-3xl">
                      {pkg.title}
                    </h3>

                    {/* Indicative Price Block */}
                    <div className="mt-5 rounded-xl border border-[#D4A94E]/30 bg-[#0F0F12] p-4">
                      <p className="text-xs font-medium text-[#B8AF9E]">
                        Indicative Sample Estimate
                      </p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#E6C578] tabular-nums">
                        {pkg.indicativeRangePkr}
                      </p>
                      <p className="mt-1 flex items-start gap-1.5 text-xs text-[#C4B89B]">
                        <Info
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A94E]"
                          aria-hidden="true"
                        />
                        <span>{pkg.indicativeNote}</span>
                      </p>
                    </div>

                    <dl className="mt-5 space-y-3 border-t border-[#D4A94E]/15 pt-5 text-sm">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#B8AF9E]">
                          Accommodation
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#EAE3D5]">
                          {pkg.accommodation}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#B8AF9E]">
                          Transport
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#EAE3D5]">
                          {pkg.transport}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 border-t border-[#D4A94E]/15 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AF9E]">
                        Typical Inclusions
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#DDD6C8]">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A94E]"
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      data-sound-handled="true"
                      onClick={() => {
                        soundEngine.play("chime");
                        onEnquirePackage(pkg);
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A94E] px-5 py-2.5 text-sm font-semibold text-[#0A0A0C] transition-all duration-150 hover:bg-[#E2BA64] active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      <span>Request Current Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </PerspectiveTiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
