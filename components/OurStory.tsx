"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface StoryPhotoItem {
  key: string;
  src: string;
  fallback?: string;
  label: string;
  tilt: number;
  isLandscape?: boolean;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// 3D Surface Shadow + အကြောမျှင်အသေးစိတ်ပါသည့် Realistic လိပ်ပြာ
function RealisticButterfly({
  idPrefix,
  className = "",
  size = 38,
  delay = 0,
  landRotate = -14,
  flightFrom = { x: 46, y: -34 },
}: {
  idPrefix: string;
  className?: string;
  size?: number;
  delay?: number;
  landRotate?: number;
  flightFrom?: { x: number; y: number };
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{
        opacity: 0,
        x: flightFrom.x,
        y: flightFrom.y,
        rotate: landRotate + 24,
        scale: 0.72,
      }}
      whileInView={{
        opacity: 1,
        x: [flightFrom.x, flightFrom.x * 0.45, 0],
        y: [flightFrom.y, flightFrom.y * 0.25 - 10, 0],
        rotate: [landRotate + 24, landRotate - 8, landRotate],
        scale: [0.72, 0.92, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1.75,
        delay,
        times: [0, 0.55, 1],
        ease: LUXURY_EASE,
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -2, 0, -1, 0],
          rotate: [0, 2.2, -1.5, 1, 0],
        }}
        transition={{
          duration: 7.2,
          delay: delay + 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <motion.div
          animate={{
            scale: [1, 0.86, 1, 0.9, 1],
            opacity: [0.34, 0.22, 0.34, 0.25, 0.34],
          }}
          transition={{
            duration: 6.4,
            delay: delay + 1.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            width: size * 0.75,
            height: size * 0.38,
            background:
              "radial-gradient(ellipse at center, rgba(35,26,18,0.55) 0%, rgba(35,26,18,0) 75%)",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/3 translate-y-2.5 rounded-full blur-[3px]"
        />

        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          className="relative z-10 overflow-visible"
        >
          <defs>
            <radialGradient
              id={`${idPrefix}-wing-l`}
              cx="65%"
              cy="45%"
              r="65%"
            >
              <stop offset="0%" stopColor="#F5DDA0" />
              <stop offset="45%" stopColor="#D7B160" />
              <stop offset="78%" stopColor="#89B2C7" />
              <stop offset="100%" stopColor="#4A381C" />
            </radialGradient>

            <radialGradient
              id={`${idPrefix}-wing-r`}
              cx="35%"
              cy="45%"
              r="65%"
            >
              <stop offset="0%" stopColor="#F5DDA0" />
              <stop offset="45%" stopColor="#D7B160" />
              <stop offset="78%" stopColor="#89B2C7" />
              <stop offset="100%" stopColor="#4A381C" />
            </radialGradient>

            <linearGradient
              id={`${idPrefix}-body`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#1D1712" />
              <stop offset="50%" stopColor="#4A3928" />
              <stop offset="100%" stopColor="#1D1712" />
            </linearGradient>
          </defs>

          <motion.g
            style={{ transformOrigin: "39px 40px" }}
            animate={{
              scaleX: [1, 0.25, 0.95, 0.3, 1, 1, 0.72, 1],
              skewY: [0, -6, 0, -5, 0, 0, -3, 0],
            }}
            transition={{
              duration: 6.4,
              delay: delay + 1.6,
              repeat: Infinity,
              times: [0, 0.06, 0.13, 0.2, 0.28, 0.68, 0.82, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M38 37 C28 16, 7 13, 8 30 C9 40, 24 44, 38 41 Z"
              fill={`url(#${idPrefix}-wing-l)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M38 42 C25 43, 13 54, 19 63 C25 70, 35 58, 38 44 Z"
              fill={`url(#${idPrefix}-wing-l)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M37 38 C27 29, 18 24, 11 24 M37 39 C26 35, 17 34, 10 34 M37 43 C28 49, 23 55, 20 60"
              stroke="#3B2C16"
              strokeOpacity="0.42"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <circle cx="11.5" cy="24" r="1.2" fill="#FFFDF8" fillOpacity="0.9" />
            <circle cx="11" cy="29" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="12.5" cy="34" r="1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="18.5" cy="57" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="22.5" cy="61" r="1" fill="#FFFDF8" fillOpacity="0.8" />
          </motion.g>

          <motion.g
            style={{ transformOrigin: "41px 40px" }}
            animate={{
              scaleX: [1, 0.25, 0.95, 0.3, 1, 1, 0.72, 1],
              skewY: [0, 6, 0, 5, 0, 0, 3, 0],
            }}
            transition={{
              duration: 6.4,
              delay: delay + 1.6,
              repeat: Infinity,
              times: [0, 0.06, 0.13, 0.2, 0.28, 0.68, 0.82, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M42 37 C52 16, 73 13, 72 30 C71 40, 56 44, 42 41 Z"
              fill={`url(#${idPrefix}-wing-r)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M42 42 C55 43, 67 54, 61 63 C55 70, 45 58, 42 44 Z"
              fill={`url(#${idPrefix}-wing-r)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M43 38 C53 29, 62 24, 69 24 M43 39 C54 35, 63 34, 70 34 M43 43 C52 49, 57 55, 60 60"
              stroke="#3B2C16"
              strokeOpacity="0.42"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <circle cx="68.5" cy="24" r="1.2" fill="#FFFDF8" fillOpacity="0.9" />
            <circle cx="69" cy="29" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="67.5" cy="34" r="1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="61.5" cy="57" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="57.5" cy="61" r="1" fill="#FFFDF8" fillOpacity="0.8" />
          </motion.g>

          <ellipse
            cx="40"
            cy="41"
            rx="1.9"
            ry="12.5"
            fill={`url(#${idPrefix}-body)`}
          />
          <circle cx="40" cy="28" r="2.1" fill="#231B15" />
          <path
            d="M39 27 C36.5 21, 34 18.5, 31.5 18.5"
            stroke="#231B15"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <circle cx="31.3" cy="18.5" r="0.9" fill="#231B15" />
          <path
            d="M41 27 C43.5 21, 46 18.5, 48.5 18.5"
            stroke="#231B15"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <circle cx="48.7" cy="18.5" r="0.9" fill="#231B15" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ၁။ 2025 — Finally, Us. ခရီးသွားအမှတ်တရ ပုံ ၁၁ ပုံ
const TRAVEL_PHOTOS: StoryPhotoItem[] = [
  { key: "tr-1", src: "/travel-1.jpg", fallback: "/album-1.jpg", label: "Kalaw · 4,291 ft", tilt: -2.2 },
  { key: "tr-2", src: "/travel-2.jpg", fallback: "/album-2.jpg", label: "Misty Hills", tilt: 2.0 },
  { key: "tr-3", src: "/travel-3.jpg", fallback: "/album-3.jpg", label: "Golden Sunflowers", tilt: 1.8 },
  { key: "tr-4", src: "/travel-4.jpg", label: "Highland Ridge", tilt: -1.8 },
  { key: "tr-5", src: "/travel-5.jpg", label: "Bagan Archway", tilt: -2.0 },
  { key: "tr-6", src: "/travel-6.jpg", label: "Scenic Railway", tilt: 2.2 },
  { key: "tr-7", src: "/travel-7.jpg", label: "Ancient Pagodas", tilt: 1.6 },
  { key: "tr-8", src: "/travel-8.jpg", label: "Temple Courtyard", tilt: -2.2 },
  { key: "tr-9", src: "/travel-9.jpg", label: "Open Horizons", tilt: -1.6 },
  { key: "tr-10", src: "/travel-10.jpg", label: "Together Always", tilt: 1.9 },
  { key: "tr-11", src: "/travel-11.jpg", label: "Our Journey", tilt: -1.8 },
];

// ၂။ The Proposal ပုံ ၅ ပုံ
const PROPOSAL_PHOTOS: StoryPhotoItem[] = [
  { key: "pr-1", src: "/proposal-1.jpg", label: "Will You Marry Me?", tilt: -1.8, isLandscape: true },
  { key: "pr-2", src: "/proposal-2.jpg", label: "The Surprise", tilt: 2.0 },
  { key: "pr-3", src: "/proposal-3.jpg", label: "Happiest Moment", tilt: 1.7 },
  { key: "pr-4", src: "/proposal-4.jpg", label: "She Said Yes", tilt: -2.1 },
  { key: "pr-5", src: "/proposal-5.jpg", label: "Forever Begins", tilt: -1.6 },
];

// ၃။ November 5, 2026 — Engagement & Signing ပုံ ၅ ပုံ
const ENGAGEMENT_PHOTOS: StoryPhotoItem[] = [
  { key: "en-1", src: "/engagement-1.jpg", label: "Nov 5, 2026 · Officially Ours", tilt: -1.8, isLandscape: true },
  { key: "en-2", src: "/engagement-2.jpg", label: "With Families' Blessings", tilt: 2.0 },
  { key: "en-3", src: "/engagement-3.jpg", label: "Signing Our Vows", tilt: 1.6 },
  { key: "en-4", src: "/engagement-4.jpg", label: "Sealed With Love", tilt: -2.0 },
  { key: "en-5", src: "/engagement-5.jpg", label: "Celebration of Love", tilt: -1.5 },
];

const LACE_PATTERN_URI = `url("data:image/svg+xml,%3Csvg width='84' height='84' viewBox='0 0 84 84' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%238E6E35' stroke-opacity='0.07' stroke-width='1'%3E%3Ccircle cx='42' cy='42' r='28'/%3E%3Ccircle cx='42' cy='42' r='16' stroke-dasharray='3 3'/%3E%3Cpath d='M42 6 C46 18, 46 24, 42 30 C38 24, 38 18, 42 6 Z'/%3E%3Cpath d='M42 78 C46 66, 46 60, 42 54 C38 60, 38 66, 42 78 Z'/%3E%3Cpath d='M6 42 C18 38, 24 38, 30 42 C24 46, 18 46, 6 42 Z'/%3E%3Cpath d='M78 42 C66 38, 60 38, 54 42 C60 46, 66 46, 78 42 Z'/%3E%3Ccircle cx='42' cy='42' r='3'/%3E%3C/g%3E%3C/svg%3E")`;

export function OurStory() {
  const { t } = useLanguage();
  const roadContainerRef = useRef<HTMLDivElement | null>(null);
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});
  const [resolvedSrcMap, setResolvedSrcMap] = useState<Record<string, string>>({});
  const [lightboxState, setLightboxState] = useState<{
    items: StoryPhotoItem[];
    index: number;
  } | null>(null);

  const { scrollYProgress } = useScroll({
    target: roadContainerRef,
    offset: ["start 65%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const carPosition = useTransform(smoothProgress, [0, 1], ["1%", "97.5%"]);
  const drivenRoadHeight = useTransform(smoothProgress, [0, 1], ["1%", "98.5%"]);

  const handlePhotoError = (photo: StoryPhotoItem) => {
    if (photo.fallback && resolvedSrcMap[photo.key] !== photo.fallback) {
      setResolvedSrcMap((prev) => ({ ...prev, [photo.key]: photo.fallback! }));
    } else {
      setHiddenKeys((prev) =>
        prev[photo.key] ? prev : { ...prev, [photo.key]: true }
      );
    }
  };

  // ကားလမ်းမပေါ်က ရွှေရောင် Milestone Marker အဝိုင်းလေး
  const renderRoadMarker = (label: string) => (
    <div className="relative z-20 hidden items-center justify-center md:col-start-2 md:flex">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C6A25A] bg-[#FFFDF9] text-xs font-semibold text-[#1E3B2F] shadow-[0_4px_14px_rgba(0,0,0,0.22)]"
      >
        {label}
      </motion.div>
    </div>
  );

  // Polaroid စက္ကူဘောင် + Tape ဒီဇိုင်း
  const renderPolaroidCard = (
    photo: StoryPhotoItem,
    originalIndex: number,
    galleryList: StoryPhotoItem[]
  ) => {
    const currentSrc = resolvedSrcMap[photo.key] || photo.src;

    return (
      <motion.button
        key={photo.key}
        type="button"
        initial={{ opacity: 0, y: 26, rotate: photo.tilt }}
        whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
        whileHover={{
          y: -6,
          rotate: 0,
          scale: 1.03,
          transition: { duration: 0.35, ease: LUXURY_EASE },
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        onClick={() =>
          setLightboxState({ items: galleryList, index: originalIndex })
        }
        className={`group relative w-full rounded-[4px] border border-[#E6DEC8] bg-[#FFFFFF] p-2 pb-3.5 text-left shadow-[0_18px_40px_rgba(38,30,22,0.13)] focus:outline-none sm:p-3 sm:pb-5 ${
          photo.isLandscape ? "max-w-[315px]" : "max-w-[275px]"
        }`}
      >
        <span className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rotate-[0.8deg] bg-[#E8DEC8]/90 shadow-2xs sm:w-14" />

        <div
          className={`relative w-full overflow-hidden bg-[#EFE8DA] ${
            photo.isLandscape ? "aspect-[4/3]" : "aspect-[4/5]"
          }`}
        >
          <img
            src={currentSrc}
            alt={photo.label}
            onError={() => handlePhotoError(photo)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E3B2F]/20 via-transparent to-transparent opacity-50 transition-opacity group-hover:opacity-15" />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1 px-0.5 sm:mt-3 sm:px-1">
          <span className="line-clamp-1 font-serif italic text-[11px] text-[#4A3F35] sm:text-xs">
            {photo.label}
          </span>
          <span className="shrink-0 text-[9px] font-medium tracking-[0.2em] text-[#9A8567]">
            {String(originalIndex + 1).padStart(2, "0")}
          </span>
        </div>
      </motion.button>
    );
  };

  // ကားလမ်းမ (အလယ်တည့်တည့်) ဘယ်/ညာ နှစ်ဖက်ခွဲ Polaroid Gallery
  const renderRoadPolaroidGallery = (
    photos: StoryPhotoItem[],
    startSide: "left" | "right" = "left"
  ) => {
    const visiblePhotos = photos.filter((p) => !hiddenKeys[p.key]);
    if (visiblePhotos.length === 0) return null;

    const firstGroup = visiblePhotos
      .map((photo, originalIndex) => ({ photo, originalIndex }))
      .filter((_, idx) => idx % 2 === 0);

    const secondGroup = visiblePhotos
      .map((photo, originalIndex) => ({ photo, originalIndex }))
      .filter((_, idx) => idx % 2 === 1);

    const leftItems = startSide === "left" ? firstGroup : secondGroup;
    const rightItems = startSide === "left" ? secondGroup : firstGroup;

    return (
      <>
        {/* Desktop (md+) */}
        <div className="mt-12 hidden md:grid md:grid-cols-[1fr_84px_1fr] md:items-start md:gap-8">
          <div
            className={`flex flex-col items-end gap-12 pr-4 ${
              startSide === "right" ? "mt-16" : ""
            }`}
          >
            {leftItems.map(({ photo, originalIndex }) =>
              renderPolaroidCard(photo, originalIndex, visiblePhotos)
            )}
          </div>

          <div />

          <div
            className={`flex flex-col items-start gap-12 pl-4 ${
              startSide === "left" ? "mt-16" : ""
            }`}
          >
            {rightItems.map(({ photo, originalIndex }) =>
              renderPolaroidCard(photo, originalIndex, visiblePhotos)
            )}
          </div>
        </div>

        {/* Mobile (< md): အလယ်ကားလမ်းဘေး ဘယ်/ညာ နှစ်ဖက်ခွဲ */}
        <div className="relative z-10 mt-8 grid grid-cols-[1fr_44px_1fr] items-start gap-2 md:hidden">
          <div className="flex flex-col items-end gap-4">
            {firstGroup.map(({ photo, originalIndex }) =>
              renderPolaroidCard(photo, originalIndex, visiblePhotos)
            )}
          </div>

          <div />

          <div className="mt-6 flex flex-col items-start gap-4">
            {secondGroup.map(({ photo, originalIndex }) =>
              renderPolaroidCard(photo, originalIndex, visiblePhotos)
            )}
          </div>
        </div>
      </>
    );
  };

  return (
    <section
      id="our-story"
      style={{ backgroundImage: LACE_PATTERN_URI }}
      className="relative overflow-x-clip bg-[#FAF6EE] px-3 pt-8 pb-20 sm:px-6 sm:pb-24"
    >
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(250,246,238,0.15) 0%, rgba(250,246,238,0.85) 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top Section Header + ခေါင်းစဉ်ဘေးမှ Realistic လိပ်ပြာ (၁) */}
        <div className="relative mx-auto max-w-2xl text-center">
          <RealisticButterfly
            idPrefix="bf-header"
            size={40}
            delay={0.2}
            landRotate={-16}
            flightFrom={{ x: 52, y: -32 }}
            className="absolute top-4 right-2 z-20 sm:top-5 sm:right-12"
          />

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="inline-block text-[10px] font-medium uppercase tracking-[0.36em] text-[#7D6B56] sm:text-xs"
          >
            {t("DITHAR & NAY YEE", "ဒီသာကျော် နှင့် နေရီရီထူး")}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2.5 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
          >
            Our Story, Our Forever
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-2 font-serif italic text-sm leading-relaxed text-[#5C4D3C] sm:text-base"
          >
            {t(
              "Every love story is beautiful, but ours is our favorite.",
              "အချစ်ဇာတ်လမ်းတိုင်း လှပကြပေမယ့် ကျွန်တော်တို့နှစ်ဦးရဲ့ ဇာတ်လမ်းလေးကတော့ အနှစ်သက်ဆုံးပါပဲ။"
            )}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
            className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-3"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <span className="text-xs text-[#8E6E35]">❀</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </motion.div>
        </div>

        {/* Center Road + Alternating Editorial Story Flow */}
        <div ref={roadContainerRef} className="relative mt-16 sm:mt-20">
          {/* =========================================================
              အလယ်တည့်တည့် ကားလမ်းမ (Mobile & Desktop နှစ်ခုလုံး left-1/2)
             ========================================================= */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 w-10 -translate-x-1/2 md:w-14">
            <div className="relative h-full w-full rounded-full border-x-2 border-[#C6A25A]/80 bg-[#2A2C2B] shadow-[0_10px_30px_rgba(30,59,47,0.18)]">
              <div
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 0)",
                  backgroundSize: "6px 6px",
                }}
                className="absolute inset-0 rounded-full"
              />
              <div className="absolute inset-y-2 left-1.5 w-[1px] bg-[#FAF6EE]/35" />
              <div className="absolute inset-y-2 right-1.5 w-[1px] bg-[#FAF6EE]/35" />
              <div
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(250,246,238,0.55) 0px, rgba(250,246,238,0.55) 10px, transparent 10px, transparent 22px)",
                }}
                className="absolute inset-y-3 left-1/2 w-[2px] -translate-x-1/2"
              />

              <motion.div
                style={{ height: drivenRoadHeight }}
                className="absolute top-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#C6A25A]/30 via-[#E5C675] to-[#FFF6D6]"
              />

              {/* Start Checkered Line */}
              <div className="absolute top-2.5 right-1.5 left-1.5 grid h-2 grid-cols-6 grid-rows-2 overflow-hidden rounded-[1px] opacity-80">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={
                      (idx + Math.floor(idx / 6)) % 2 === 0
                        ? "bg-[#FAF6EE]"
                        : "bg-[#1E3B2F]"
                    }
                  />
                ))}
              </div>

              {/* Finish Checkered Line */}
              <div className="absolute right-1.5 bottom-2.5 left-1.5 grid h-2.5 grid-cols-6 grid-rows-2 overflow-hidden rounded-[1px] opacity-90">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={
                      (idx + Math.floor(idx / 6)) % 2 === 0
                        ? "bg-[#FAF6EE]"
                        : "bg-[#1E3B2F]"
                    }
                  />
                ))}
              </div>

              {/* Scroll ဆွဲတိုင်း မောင်းဆင်းမည့် GT ပြိုင်ကားလေး */}
              <motion.div
                style={{ top: carPosition }}
                className="absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
              >
                <svg
                  viewBox="0 0 64 118"
                  className="h-20 w-11 drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)] md:h-24 md:w-13"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="headlightBeam"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#FFF3C4" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="15,92 6,118 27,118 23,92"
                    fill="url(#headlightBeam)"
                  />
                  <polygon
                    points="41,92 37,118 58,118 49,92"
                    fill="url(#headlightBeam)"
                  />
                  <rect
                    x="13"
                    y="8"
                    width="38"
                    height="5"
                    rx="2.5"
                    fill="#142920"
                    stroke="#C6A25A"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="9"
                    cy="54"
                    rx="3.5"
                    ry="2"
                    fill="#1E3B2F"
                    stroke="#C6A25A"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="55"
                    cy="54"
                    rx="3.5"
                    ry="2"
                    fill="#1E3B2F"
                    stroke="#C6A25A"
                    strokeWidth="1"
                  />
                  <path
                    d="M15 12 C15 8, 22 6, 32 6 C42 6, 49 8, 49 12 L52 34 C53 45, 53 62, 51 74 L49 88 C48 93, 42 96, 32 96 C22 96, 16 93, 15 88 L13 74 C11 62, 11 45, 12 34 Z"
                    fill="#1E3B2F"
                    stroke="#D8B66D"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="28.5"
                    y="8"
                    width="2.3"
                    height="86"
                    fill="#E5C675"
                    fillOpacity="0.85"
                  />
                  <rect
                    x="33.2"
                    y="8"
                    width="2.3"
                    height="86"
                    fill="#E5C675"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M20 20 C24 17, 40 17, 44 20 L42 32 C38 30, 26 30, 22 32 Z"
                    fill="#101D17"
                    stroke="#C6A25A"
                    strokeWidth="0.9"
                  />
                  <rect
                    x="20"
                    y="33"
                    width="24"
                    height="21"
                    rx="6"
                    fill="#26493A"
                    stroke="#C6A25A"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M19 54 C24 52, 40 52, 45 54 L47 67 C41 64, 23 64, 17 67 Z"
                    fill="#101D17"
                    stroke="#C6A25A"
                    strokeWidth="1"
                  />
                  <path
                    d="M25 76 L39 76"
                    stroke="#C6A25A"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <ellipse cx="19" cy="91" rx="3.2" ry="1.8" fill="#FFF8DC" />
                  <ellipse cx="45" cy="91" rx="3.2" ry="1.8" fill="#FFF8DC" />
                  <rect x="17" y="9" width="6" height="2" rx="1" fill="#E05A47" />
                  <rect x="41" y="9" width="6" height="2" rx="1" fill="#E05A47" />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* =========================================================
              အပိုင်း (၁) — 2019 — Where It All Began
             ========================================================= */}
          <div className="relative">
            {/* Mobile (< md): စာသားကို အပေါ်မှာ သပ်သပ်ရပ်ရပ်ဖော်ပြ + ပုံကို အလယ်လမ်းကြောင်း ဘယ်/ညာခွဲ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="relative z-10 mx-auto max-w-sm rounded-2xl bg-[#FAF6EE]/95 px-3 py-2 text-center shadow-2xs md:hidden"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E6E35]">
                {t("CHAPTER ONE · 2019", "အခန်း (၁) · ၂၀၁၉")}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F]"
              >
                2019 — Where It All Began
              </h3>
              <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#C6A25A]/75" />
              <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35]">
                {t(
                  "We first crossed paths through mutual friends and began as friends, never imagining that one day we would become each other’s forever.",
                  "သူငယ်ချင်းများမှတစ်ဆင့် စတင်ဆုံစည်းခဲ့ကြပြီး ရိုးရိုးသူငယ်ချင်းများအဖြစ် စတင်ခဲ့ရာမှ တစ်နေ့တွင် တစ်ဦး၏ ထာဝရလက်တွဲဖော် ဖြစ်လာလိမ့်မည်ဟု မထင်မှတ်ခဲ့ကြပါ။"
                )}
              </p>
            </motion.div>

            <div className="relative z-10 mt-6 grid grid-cols-[1fr_44px_1fr] items-center gap-2 md:mt-0 md:grid-cols-[1fr_84px_1fr] md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 24, rotate: -1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
                whileHover={{ rotate: 0, y: -4 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="col-start-1 flex justify-end md:pr-4"
              >
                <div className="group relative w-full max-w-[315px] rounded-[4px] border border-[#E6DEC8] bg-[#FFFFFF] p-2 pb-3.5 shadow-[0_20px_48px_rgba(38,30,22,0.14)] sm:p-3 sm:pb-5">
                  <span className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 bg-[#E8DEC8]/90 shadow-2xs sm:w-14" />
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8DA]">
                    <img
                      src="/story-1.jpg"
                      alt="A special moment at our friends' wedding"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.endsWith("/album-1.jpg")) {
                          target.src = "/album-1.jpg";
                        }
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 px-1 text-center font-serif italic text-[11px] leading-relaxed text-[#5C4D3C] sm:mt-3.5 sm:px-2 sm:text-sm">
                    {t(
                      "A special moment at our friends' wedding.",
                      "သူငယ်ချင်းများ၏ မင်္ဂလာပွဲမှ အမှတ်တရတစ်ခု"
                    )}
                  </p>
                </div>
              </motion.div>

              {renderRoadMarker("1")}

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
                className="hidden md:col-start-3 md:block md:pl-6 md:text-left"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6E35] sm:text-[11px]">
                  {t("CHAPTER ONE · 2019", "အခန်း (၁) · ၂၀၁၉")}
                </p>

                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
                >
                  2019 — Where It All Began
                </h3>

                <div className="my-3.5 h-[1px] w-14 bg-[#C6A25A]/75" />

                <p className="max-w-md font-serif italic text-sm leading-relaxed text-[#4A3F35] sm:text-base">
                  {t(
                    "We first crossed paths through mutual friends and began as friends, never imagining that one day we would become each other’s forever.",
                    "သူငယ်ချင်းများမှတစ်ဆင့် စတင်ဆုံစည်းခဲ့ကြပြီး ရိုးရိုးသူငယ်ချင်းများအဖြစ် စတင်ခဲ့ရာမှ တစ်နေ့တွင် တစ်ဦး၏ ထာဝရလက်တွဲဖော် ဖြစ်လာလိမ့်မည်ဟု မထင်မှတ်ခဲ့ကြပါ။"
                  )}
                </p>
              </motion.div>
            </div>
          </div>

          {/* =========================================================
              အပိုင်း (၂) — Seven Years of Love
             ========================================================= */}
          <div className="relative mt-20 sm:mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="relative z-10 mx-auto max-w-sm rounded-2xl bg-[#FAF6EE]/95 px-3 py-2 text-center shadow-2xs md:hidden"
            >
              <RealisticButterfly
                idPrefix="bf-seven-m"
                size={30}
                delay={0.25}
                landRotate={16}
                flightFrom={{ x: -32, y: -20 }}
                className="mb-1 inline-block"
              />
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E6E35]">
                {t("CHAPTER TWO · PATIENCE & DEVOTION", "အခန်း (၂) · နှစ်ရှည်ချစ်ခြင်း")}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F]"
              >
                Seven Years of Love
              </h3>
              <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#C6A25A]/75" />
              <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35]">
                {t(
                  "Through patience, endless affection, and countless little moments, one heart never gave up.",
                  "သည်းခံခြင်း၊ မကုန်ခန်းနိုင်သော ချစ်ခြင်းမေတ္တာနှင့် မရေမတွက်နိုင်သော အမှတ်တရလေးများစွာဖြင့် နှလုံးသားတစ်စုံသည် ဘယ်သောအခါမှ လက်မလျှော့ခဲ့ပါ။"
                )}
              </p>
            </motion.div>

            <div className="hidden md:grid md:grid-cols-[1fr_84px_1fr] md:items-center md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="relative md:col-start-1 md:pr-6 md:text-right"
              >
                <RealisticButterfly
                  idPrefix="bf-seven"
                  size={34}
                  delay={0.3}
                  landRotate={16}
                  flightFrom={{ x: -42, y: -26 }}
                  className="mb-1 inline-block md:-mr-1"
                />

                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6E35] sm:text-[11px]">
                  {t("CHAPTER TWO · PATIENCE & DEVOTION", "အခန်း (၂) · နှစ်ရှည်ချစ်ခြင်း")}
                </p>

                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
                >
                  Seven Years of Love
                </h3>

                <div className="my-3.5 h-[1px] w-14 bg-[#C6A25A]/75 md:ml-auto" />

                <p className="max-w-md font-serif italic text-sm leading-relaxed text-[#4A3F35] sm:text-base md:ml-auto">
                  {t(
                    "Through patience, endless affection, and countless little moments, one heart never gave up.",
                    "သည်းခံခြင်း၊ မကုန်ခန်းနိုင်သော ချစ်ခြင်းမေတ္တာနှင့် မရေမတွက်နိုင်သော အမှတ်တရလေးများစွာဖြင့် နှလုံးသားတစ်စုံသည် ဘယ်သောအခါမှ လက်မလျှော့ခဲ့ပါ။"
                  )}
                </p>
              </motion.div>

              {renderRoadMarker("2")}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.14, ease: LUXURY_EASE }}
                className="border-l border-[#C6A25A]/60 pl-6 text-left md:col-start-3"
              >
                <p className="font-serif italic text-lg leading-relaxed text-[#7D6B56]">
                  &ldquo;2,555 days of quiet prayers, shared laughter, and
                  waiting for the right season.&rdquo;
                </p>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                  2019 — 2025
                </span>
              </motion.div>
            </div>
          </div>

          {/* =========================================================
              အပိုင်း (၃) — 2025 — Finally, Us.
             ========================================================= */}
          <div className="relative mt-20 sm:mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="relative z-10 mx-auto max-w-sm rounded-2xl bg-[#FAF6EE]/95 px-3 py-2 text-center shadow-2xs md:hidden"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E6E35]">
                {t("CHAPTER THREE · 2025", "အခန်း (၃) · ၂၀၂၅")}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F]"
              >
                2025 — Finally, Us.
              </h3>
              <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#C6A25A]/75" />
              <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35]">
                {t(
                  "After years of waiting, love found its way to two hearts. We became each other’s favorite travel companion, creating countless memories.",
                  "နှစ်ပေါင်းများစွာ စောင့်ဆိုင်းခဲ့ပြီးနောက် ချစ်ခြင်းမေတ္တာသည် နှလုံးသားနှစ်ခုဆီသို့ လမ်းရှာတွေ့ရှိခဲ့သည်။ တစ်ဦး၏ အနှစ်သက်ဆုံး ခရီးသွားဖော်များ ဖြစ်လာကြပြီး မရေမတွက်နိုင်သော အမှတ်တရများစွာကို အတူဖန်တီးခဲ့ကြသည်။"
                )}
              </p>
            </motion.div>

            <div className="hidden md:grid md:grid-cols-[1fr_84px_1fr] md:items-center md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="border-r border-[#C6A25A]/60 pr-6 text-right md:col-start-1"
              >
                <p className="font-serif italic text-lg leading-relaxed text-[#7D6B56]">
                  &ldquo;From Kalaw&apos;s misty highlands to Bagan&apos;s
                  golden temples—every mile was better together.&rdquo;
                </p>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                  OUR ADVENTURES
                </span>
              </motion.div>

              {renderRoadMarker("3")}

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
                className="md:col-start-3 md:pl-6 md:text-left"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6E35] sm:text-[11px]">
                  {t("CHAPTER THREE · 2025", "အခန်း (၃) · ၂၀၂၅")}
                </p>

                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
                >
                  2025 — Finally, Us.
                </h3>

                <div className="my-3.5 h-[1px] w-14 bg-[#C6A25A]/75" />

                <p className="max-w-md font-serif italic text-sm leading-relaxed text-[#4A3F35] sm:text-base">
                  {t(
                    "After years of waiting, love found its way to two hearts. We became each other’s favorite travel companion, creating countless memories.",
                    "နှစ်ပေါင်းများစွာ စောင့်ဆိုင်းခဲ့ပြီးနောက် ချစ်ခြင်းမေတ္တာသည် နှလုံးသားနှစ်ခုဆီသို့ လမ်းရှာတွေ့ရှိခဲ့သည်။ တစ်ဦး၏ အနှစ်သက်ဆုံး ခရီးသွားဖော်များ ဖြစ်လာကြပြီး မရေမတွက်နိုင်သော အမှတ်တရများစွာကို အတူဖန်တီးခဲ့ကြသည်။"
                  )}
                </p>
              </motion.div>
            </div>

            {renderRoadPolaroidGallery(TRAVEL_PHOTOS, "left")}
          </div>

          {/* =========================================================
              အပိုင်း (၄) — The Proposal
             ========================================================= */}
          <div className="relative mt-20 sm:mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="relative z-10 mx-auto max-w-sm rounded-2xl bg-[#FAF6EE]/95 px-3 py-2 text-center shadow-2xs md:hidden"
            >
              <RealisticButterfly
                idPrefix="bf-proposal-m"
                size={30}
                delay={0.25}
                landRotate={-16}
                flightFrom={{ x: 32, y: -20 }}
                className="mb-1 inline-block"
              />
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E6E35]">
                {t(
                  "CHAPTER FOUR · THE QUESTION",
                  "အခန်း (၄) · လက်ထပ်ခွင့်တောင်းခံခြင်း"
                )}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F]"
              >
                The Proposal
              </h3>
              <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#C6A25A]/75" />
              <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35]">
                {t(
                  "On his birthday, surrounded by his closest friends, he surprised me with four unforgettable words: “Will you marry me?”",
                  "သူ့ရဲ့မွေးနေ့လေးမှာ အရင်းနှီးဆုံး သူငယ်ချင်းတွေရဲ့ ရှေ့မှောက်မှာပဲ မမေ့နိုင်စရာ စကားလေးခွန်းဖြစ်တဲ့ “ကိုယ့်ကို လက်ထပ်နိုင်မလား” ဆိုပြီး အံ့ဩပျော်ရွှင်စေခဲ့ပါတယ်။"
                )}
              </p>
            </motion.div>

            <div className="hidden md:grid md:grid-cols-[1fr_84px_1fr] md:items-center md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="relative md:col-start-1 md:pr-6 md:text-right"
              >
                <RealisticButterfly
                  idPrefix="bf-proposal"
                  size={35}
                  delay={0.3}
                  landRotate={-16}
                  flightFrom={{ x: 40, y: -24 }}
                  className="mb-1 inline-block"
                />

                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6E35] sm:text-[11px]">
                  {t(
                    "CHAPTER FOUR · THE QUESTION",
                    "အခန်း (၄) · လက်ထပ်ခွင့်တောင်းခံခြင်း"
                  )}
                </p>

                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
                >
                  The Proposal
                </h3>

                <div className="my-3.5 h-[1px] w-14 bg-[#C6A25A]/75 md:ml-auto" />

                <p className="max-w-md font-serif italic text-sm leading-relaxed text-[#4A3F35] sm:text-base md:ml-auto">
                  {t(
                    "On his birthday, surrounded by his closest friends, he surprised me with four unforgettable words: “Will you marry me?”",
                    "သူ့ရဲ့မွေးနေ့လေးမှာ အရင်းနှီးဆုံး သူငယ်ချင်းတွေရဲ့ ရှေ့မှောက်မှာပဲ မမေ့နိုင်စရာ စကားလေးခွန်းဖြစ်တဲ့ “ကိုယ့်ကို လက်ထပ်နိုင်မလား” ဆိုပြီး အံ့ဩပျော်ရွှင်စေခဲ့ပါတယ်။"
                  )}
                </p>
              </motion.div>

              {renderRoadMarker("4")}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.14, ease: LUXURY_EASE }}
                className="border-l border-[#C6A25A]/60 pl-6 text-left md:col-start-3"
              >
                <p className="font-serif italic text-lg leading-relaxed text-[#7D6B56]">
                  &ldquo;Four words that turned a birthday wish into our
                  forever promise.&rdquo;
                </p>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                  SHE SAID YES
                </span>
              </motion.div>
            </div>

            {renderRoadPolaroidGallery(PROPOSAL_PHOTOS, "right")}
          </div>

          {/* =========================================================
              အပိုင်း (၅) — November 5, 2026
             ========================================================= */}
          <div className="relative mt-20 sm:mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="relative z-10 mx-auto max-w-sm rounded-2xl bg-[#FAF6EE]/95 px-3 py-2 text-center shadow-2xs md:hidden"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E6E35]">
                {t(
                  "CHAPTER FIVE · ENGAGEMENT & SIGNING",
                  "အခန်း (၅) · စေ့စပ်လက်မှတ်ရေးထိုးပွဲ"
                )}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F]"
              >
                November 5, 2026
              </h3>
              <div className="mx-auto my-2.5 h-[1px] w-12 bg-[#C6A25A]/75" />
              <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35]">
                {t(
                  "With our families’ blessings, we celebrated our engagement and signed our marriage documents.",
                  "နှစ်ဖက်သောမိဘများ၏ ကောင်းချီးမင်္ဂလာနှင့်အတူ ကျွန်တော်တို့နှစ်ဦး၏ စေ့စပ်ပွဲနှင့် မင်္ဂလာမော်ကွန်းတင် လက်မှတ်ရေးထိုးပွဲကို ပျော်ရွှင်စွာ ကျင်းပပြုလုပ်ခဲ့ပါသည်။"
                )}
              </p>
            </motion.div>

            <div className="hidden md:grid md:grid-cols-[1fr_84px_1fr] md:items-center md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="border-r border-[#C6A25A]/60 pr-6 text-right md:col-start-1"
              >
                <p className="font-serif italic text-lg leading-relaxed text-[#7D6B56]">
                  &ldquo;Blessed by both families, sealed with love and
                  gratitude.&rdquo;
                </p>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                  OFFICIALLY ENGAGED
                </span>
              </motion.div>

              {renderRoadMarker("5")}

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
                className="md:col-start-3 md:pl-6 md:text-left"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6E35] sm:text-[11px]">
                  {t(
                    "CHAPTER FIVE · ENGAGEMENT & SIGNING",
                    "အခန်း (၅) · စေ့စပ်လက်မှတ်ရေးထိုးပွဲ"
                  )}
                </p>

                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
                >
                  November 5, 2026
                </h3>

                <div className="my-3.5 h-[1px] w-14 bg-[#C6A25A]/75" />

                <p className="max-w-md font-serif italic text-sm leading-relaxed text-[#4A3F35] sm:text-base">
                  {t(
                    "With our families’ blessings, we celebrated our engagement and signed our marriage documents.",
                    "နှစ်ဖက်သောမိဘများ၏ ကောင်းချီးမင်္ဂလာနှင့်အတူ ကျွန်တော်တို့နှစ်ဦး၏ စေ့စပ်ပွဲနှင့် မင်္ဂလာမော်ကွန်းတင် လက်မှတ်ရေးထိုးပွဲကို ပျော်ရွှင်စွာ ကျင်းပပြုလုပ်ခဲ့ပါသည်။"
                  )}
                </p>
              </motion.div>
            </div>

            {renderRoadPolaroidGallery(ENGAGEMENT_PHOTOS, "left")}
          </div>
        </div>

        {/* =========================================================
            အပိုင်း (၆) — January 3, 2027
           ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative z-10 mx-auto mt-14 max-w-2xl rounded-2xl bg-[#FAF6EE]/95 pt-4 text-center"
        >
          <RealisticButterfly
            idPrefix="bf-finish"
            size={36}
            delay={0.3}
            landRotate={14}
            flightFrom={{ x: -38, y: -22 }}
            className="mx-auto mb-2 inline-block"
          />

          <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#8E6E35] sm:text-xs">
            {t("DESTINATION FOREVER", "ထာဝရပန်းတိုင်")}
          </p>

          <h3
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
          >
            January 3, 2027
          </h3>

          <div className="mx-auto my-5 flex max-w-[220px] items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <span className="text-xs text-[#8E6E35]">♥</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </div>

          <p className="mx-auto max-w-xl font-serif italic text-base leading-relaxed text-[#2A211C] sm:text-lg">
            {t(
              "And now, our forever begins. We would be honored to have you celebrate this beautiful new chapter with us.",
              "ယခုအခါ ကျွန်တော်တို့၏ ထာဝရခရီးလမ်း စတင်ပါပြီ။ လှပသော ဘဝစာမျက်နှာသစ်လေးကို အတူတကွ ဂုဏ်ပြုဆင်နွှဲပေးပါရန် လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။"
            )}
          </p>
        </motion.div>
      </div>

      {/* =========================================================
          ပုံကြီးချဲ့ကြည့်ရန် Lightbox Modal
         ========================================================= */}
      <AnimatePresence>
        {lightboxState && lightboxState.items[lightboxState.index] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxState(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1613]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-3xl overflow-hidden rounded-3xl border border-[#C6A25A]/70 bg-[#FFFDF9] p-2.5 shadow-2xl"
            >
              <img
                src={
                  resolvedSrcMap[
                    lightboxState.items[lightboxState.index].key
                  ] || lightboxState.items[lightboxState.index].src
                }
                alt={lightboxState.items[lightboxState.index].label}
                className="max-h-[76vh] w-auto rounded-2xl object-contain"
              />

              <div className="mt-2.5 flex items-center justify-between px-3 pb-1 text-xs text-[#4A3F35]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.items.length) %
                              prev.items.length,
                          }
                        : null
                    )
                  }
                  className="rounded-full border border-[#D8C7A8] px-4 py-1.5 font-medium hover:bg-[#FAF6EE]"
                >
                  ← Prev
                </button>

                <span className="font-serif italic text-[#8E6E35]">
                  {lightboxState.items[lightboxState.index].label} ·{" "}
                  {lightboxState.index + 1} / {lightboxState.items.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index + 1) % prev.items.length,
                          }
                        : null
                    )
                  }
                  className="rounded-full border border-[#D8C7A8] px-4 py-1.5 font-medium hover:bg-[#FAF6EE]"
                >
                  Next →
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3B2F]/85 text-sm text-[#FAF6EE] shadow hover:bg-[#1E3B2F]"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}