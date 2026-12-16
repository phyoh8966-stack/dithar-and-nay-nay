"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

// စာအိတ်ပွင့်သွားပြီး Hero သို့ ကူးပြောင်းမည့် စက္ကန့်အတိအကျ (လိုအပ်ပါက 4.8 ~ 6.5 အတွင်း ချိန်ညှိနိုင်ပါသည်)
const OPEN_AT_SECONDS = 5.5;

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const { language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasOpenedRef = useRef(false);

  const finishIntro = () => {
    if (hasOpenedRef.current) return;
    hasOpenedRef.current = true;
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    if (videoRef.current) videoRef.current.pause();
    onOpen();
  };

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  const handleStartIntro = () => {
    if (isPlaying) return;
    setIsPlaying(true);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          finishIntro();
        });
      }
    }

    // Video timeUpdate မအလုပ်လုပ်ပါက အရန် Timer ဖြင့် ပိတ်မည်
    fallbackTimerRef.current = setTimeout(() => {
      finishIntro();
    }, (OPEN_AT_SECONDS + 0.8) * 1000);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= OPEN_AT_SECONDS) {
      finishIntro();
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    finishIntro();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      onClick={handleStartIntro}
      className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#EDE5D5]"
    >
      {/* စာအိတ်ပိတ်ပုံအသေ - ဖုန်းမှာပါ လိပ်ပြာလေးတွေ အပြည့်ပေါ်စေရန် object-contain */}
      {!isPlaying && (
        <img
          src="/envelope-closed.jpg"
          alt="Wedding Envelope"
          className="absolute inset-0 z-0 h-full w-full object-contain md:object-cover"
        />
      )}

      {/* စာအိတ်ပွင့် Video */}
      <video
        ref={videoRef}
        src="/intro.mp4"
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={finishIntro}
        className={`absolute inset-0 z-0 h-full w-full object-contain md:object-cover transition-opacity duration-300 ${
          isPlaying ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* စာအိတ်ပွင့်ခါနီး (၄.၂ စက္ကန့်တွင်) အငွေ့လေး စတက်လာမည့် အလွှာ */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1.2,
            delay: Math.max(0, OPEN_AT_SECONDS - 1.3),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#FAF6EE]/95 backdrop-blur-md" />
        </motion.div>
      )}

      {/* Animated Tap to Open ခလုတ် */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.9, delay: 0.2 },
            scale: { duration: 0.9, delay: 0.2 },
            y: {
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            },
          }}
          className="pointer-events-none relative z-10 mt-36 flex flex-col items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/92 px-7 py-3 text-center shadow-[0_10px_30px_rgba(42,33,28,0.18)] backdrop-blur-sm sm:mt-64 sm:px-8 sm:py-3.5"
        >
          <span
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="text-2xl leading-none text-[#2A211C] sm:text-3xl"
          >
            You&apos;re invited
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#7D6B56]">
            {language === "my" ? "ဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN"}
          </span>
        </motion.div>
      )}

      {/* SKIP ခလုတ် */}
      {isPlaying && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-[#D8C7A8]/80 bg-[#FAF6EE]/85 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#3E352C] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          SKIP
        </button>
      )}
    </motion.div>
  );
}