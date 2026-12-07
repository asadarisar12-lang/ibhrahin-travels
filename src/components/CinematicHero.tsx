import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, MessageCircle, Pause, Play } from "lucide-react";
import { AGENCY_CONFIG, buildWhatsAppUrl } from "../data/agencyContent";
import { soundEngine } from "../utils/soundEffects";

function getJourneyStage(progress: number): {
  label: string;
  sublabel: string;
} {
  if (progress < 0.34) {
    return {
      label: "Departure from Pakistan",
      sublabel: "Ascent into golden-hour skies",
    };
  }
  if (progress < 0.68) {
    return {
      label: "En Route to Saudi Arabia",
      sublabel: "Steady passage toward the Hijaz",
    };
  }
  return {
    label: "Arrival Above Makkah",
    sublabel: "Masjid al-Haram & the Holy Kaaba revealed",
  };
}

export const CinematicHero: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const durationRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect user reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Ultra-smooth scroll-to-progress tracking + damped rAF scrubbing
  useEffect(() => {
    const updateScrollTarget = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetProgressRef.current = raw;
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const video = videoRef.current;
      const duration = durationRef.current;

      if (!isAutoPlaying && !reducedMotion) {
        const diff = targetProgressRef.current - currentProgressRef.current;
        if (Math.abs(diff) > 0.0003) {
          const factor = 1 - Math.exp(-13 * dt);
          currentProgressRef.current += diff * factor;
          setProgress(currentProgressRef.current);
        }

        if (
          video &&
          duration > 0 &&
          video.readyState >= 2 &&
          !video.seeking &&
          Math.abs(video.currentTime - currentProgressRef.current * duration) > 0.02
        ) {
          video.currentTime = Math.min(
            Math.max(0, currentProgressRef.current * duration),
            Math.max(0, duration - 0.04)
          );
        }
      } else if (isAutoPlaying && video && duration > 0) {
        const p = Math.min(1, Math.max(0, video.currentTime / duration));
        currentProgressRef.current = p;
        setProgress(p);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
    };
  }, [isAutoPlaying, reducedMotion]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      durationRef.current = video.duration;
      video.pause();
      setVideoReady(true);
      setVideoFailed(false);
      video.currentTime = currentProgressRef.current * video.duration;
    }
  };

  const handleToggleAutoPlay = () => {
    soundEngine.play("tap");
    const video = videoRef.current;
    if (!video || videoFailed) return;
    if (isAutoPlaying) {
      video.pause();
      setIsAutoPlaying(false);
    } else {
      video.muted = true;
      video
        .play()
        .then(() => setIsAutoPlaying(true))
        .catch(() => setIsAutoPlaying(false));
    }
  };

  const handleManualScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextProgress = Number(e.target.value);
    setIsAutoPlaying(false);
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
    targetProgressRef.current = nextProgress;
    currentProgressRef.current = nextProgress;
    setProgress(nextProgress);
    if (video && durationRef.current > 0 && video.readyState >= 2) {
      video.currentTime = nextProgress * durationRef.current;
    }
  };

  const stage = getJourneyStage(progress);
  const seamlessBottomOpacity = Math.min(1, Math.max(0, (progress - 0.84) / 0.16));

  return (
    <section
      id="home"
      aria-label="Flight from Pakistan to Makkah hero sequence"
      ref={wrapperRef}
      className={
        reducedMotion
          ? "relative h-[calc(100vh-4rem)] min-h-[560px]"
          : "relative h-[260vh]"
      }
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden bg-[#0A0A0C]">
        {/* Architectural Gold & Obsidian Static Fallback Backdrop */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-500 ${
            videoReady && !videoFailed ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C] via-[#171410] to-[#3A2C16]/60" />
          <svg
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-60"
          >
            <defs>
              <radialGradient id="makkah-gold-glow" cx="62%" cy="42%" r="55%">
                <stop offset="0%" stopColor="#E6C578" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#A67C2E" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0A0A0C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1440" height="810" fill="url(#makkah-gold-glow)" />
            <path
              d="M0 540 L180 480 L360 520 L560 440 L780 500 L980 450 L1180 495 L1440 430 L1440 810 L0 810 Z"
              fill="#0A0A0C"
              fillOpacity="0.72"
            />
            <rect x="640" y="540" width="160" height="58" fill="#0B0B0D" />
            <rect
              x="698"
              y="524"
              width="44"
              height="44"
              fill="#0E0E10"
              stroke="#D4A94E"
              strokeWidth="1.5"
            />
            <rect x="626" y="458" width="10" height="140" fill="#181612" />
            <rect x="804" y="458" width="10" height="140" fill="#181612" />
          </svg>
        </div>

        {/* User-supplied Pakistan-to-Makkah flight video */}
        {!videoFailed && (
          <video
            ref={videoRef}
            src={AGENCY_CONFIG.heroVideoPath}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={handleLoadedMetadata}
            onError={() => setVideoFailed(true)}
            onEnded={() => setIsAutoPlaying(false)}
            aria-label="Cinematic aerial flight sequence departing Pakistan and arriving above Masjid al-Haram in Makkah"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Measured obsidian contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/92 via-[#0A0A0C]/45 to-[#0A0A0C]/40"
        />

        {/* Seamless transition wash into obsidian body at end of scroll sequence */}
        <div
          aria-hidden="true"
          style={{ opacity: seamlessBottomOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0A0A0C] to-transparent"
        />

        {/* Foreground Editorial Hero Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-between px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl pt-2 sm:pt-6"
          >
            <p className="text-xs font-medium tracking-wider text-[#E6C578] sm:text-sm">
              {AGENCY_CONFIG.hero.kicker}
            </p>

            <h1
              className="mt-4 font-display font-semibold leading-[1.06] tracking-tight text-[#F5F0E6]"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4.35rem)",
                textWrap: "balance",
              }}
            >
              {AGENCY_CONFIG.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DDD6C8] sm:text-lg">
              {AGENCY_CONFIG.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#packages"
                data-sound-handled="true"
                onClick={() => soundEngine.play("chime")}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4A94E] px-6 py-3 text-sm font-semibold text-[#0A0A0C] shadow-lg shadow-[#D4A94E]/15 transition-all duration-150 hover:bg-[#E2BA64] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                {AGENCY_CONFIG.hero.primaryCta}
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-sound-handled="true"
                onClick={() => soundEngine.play("chime")}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4A94E]/45 bg-[#121216]/80 px-6 py-3 text-sm font-medium text-[#F5F0E6] transition-all duration-150 hover:border-[#E6C578] hover:bg-[#1A1A20] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A94E]" aria-hidden="true" />
                <span>{AGENCY_CONFIG.hero.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Flight Scroll Progress & Accessible Controls Bar */}
          <div className="flex flex-col gap-4 border-t border-[#D4A94E]/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-sm font-semibold text-[#F5F0E6]">
                {stage.label}
              </span>
              <span className="text-[#D4A94E]" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-[#C6BEB0] sm:text-sm">
                {stage.sublabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!videoFailed && videoReady && (
                <>
                  <button
                    type="button"
                    data-sound-handled="true"
                    onClick={handleToggleAutoPlay}
                    aria-label={
                      isAutoPlaying
                        ? "Pause flight sequence"
                        : "Play flight sequence automatically"
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#D4A94E]/30 bg-[#121216]/85 px-3 py-1.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:border-[#D4A94E] whitespace-nowrap shrink-0"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#D4A94E]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#D4A94E]" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <label className="flex items-center gap-2 text-xs text-[#C6BEB0]">
                    <span className="sr-only">Scrub flight sequence</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={progress}
                      onChange={handleManualScrub}
                      aria-label="Flight sequence progress"
                      className="h-1.5 w-28 cursor-pointer accent-[#D4A94E] sm:w-36"
                    />
                  </label>
                </>
              )}

              {!reducedMotion && (
                <a
                  href="#packages"
                  data-sound-handled="true"
                  onClick={() => soundEngine.play("soft")}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#E6C578] transition-colors hover:text-[#F5F0E6] whitespace-nowrap shrink-0"
                >
                  <span>Scroll to fly</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
