"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const { language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStartIntro = () => {
    if (isPlaying) return;
    setIsPlaying(true);

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        onOpen();
      });
    }

    // Video error သို့မဟုတ် အချိန်ကြာလွန်းရင် အလိုအလျောက် ဖွင့်ပေးရန်
    fallbackTimerRef.current = setTimeout(() => {
      onOpen();
    }, 6500);
  };

  const handleComplete = () => {
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    onOpen();
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      onClick={handleStartIntro}
      className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#EDE5D5]"
    >
      {/* စာအိတ်ပိတ်ပုံ (မနှိပ်ခင်) */}
      {!isPlaying && (
        <img
          src="/envelope-closed.jpg"
          alt="Wedding Envelope Intro"
          className="absolute inset-0 z-0 h-full w-full object-contain md:object-cover"
        />
      )}

      {/* စာအိတ်ပွင့် MP4 Video (နှိပ်ပြီးမှ Play မည်) */}
      <video
        ref={videoRef}
        src="/intro.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={handleComplete}
        onError={handleComplete}
        className={`absolute inset-0 z-0 h-full w-full object-contain transition-opacity duration-300 md:object-cover ${
          isPlaying ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Video အဆုံးသတ်ခါနီးတွင် အငွေ့လေးများ တက်လာမည့် အလွှာ */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 3.8, ease: [0.22, 1, 0.36, 1] }}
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
          className="pointer-events-none relative z-10 mt-44 flex flex-col items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/92 px-8 py-3.5 text-center shadow-[0_10px_30px_rgba(42,33,28,0.18)] backdrop-blur-sm sm:mt-64"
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