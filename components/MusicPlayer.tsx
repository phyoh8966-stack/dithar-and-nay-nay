"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface MusicPlayerProps {
  active?: boolean;
}

const MUSIC_SRC = "/music.mp3";
const SONG_TITLE = "PERFECT";

export function MusicPlayer({ active = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // စာအိတ်ပွင့်သည်နှင့် (active = true) သီချင်းအလိုအလျောက် စဖွင့်ပေးခြင်း
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;

    if (active) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [active]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  if (!active) {
    return (
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" playsInline />
    );
  }

  return (
    <>
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" playsInline />

      {/* ဖုန်းတွင် ကျစ်ကျစ်လျစ်လျစ် အသေးလေးပေါ်ပြီး Desktop တွင် စာတန်းပါ အပြည့်ပေါ်မည့် Capsule Pill */}
      <motion.button
        type="button"
        onClick={toggleMusic}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        className={`group fixed right-3 bottom-3 z-[70] flex items-center gap-2 rounded-full border py-1.5 pr-3 pl-2.5 shadow-[0_10px_24px_rgba(30,59,47,0.18)] backdrop-blur-md transition-colors duration-300 focus:outline-none sm:right-6 sm:bottom-6 sm:gap-3 sm:py-2 sm:pr-5 sm:pl-3.5 sm:shadow-[0_14px_34px_rgba(30,59,47,0.18)] ${
          isPlaying
            ? "border-[#C6A25A] bg-[#1E3B2F]/95 text-[#FAF6EE]"
            : "border-[#C6A25A]/80 bg-[#FFFDF9]/92 text-[#1E3B2F] hover:border-[#1E3B2F]/60 hover:bg-[#FFFDF9]"
        }`}
      >
        {/* ဘယ်ဘက် ကုန်တင်ကား SVG (ဖွင့်ထားချိန် ရှေ့မီးလင်းပြီး ဂီတသင်္ကေတလေးတွေ လွင့်ထွက်မည်) */}
        <div className="relative flex h-7 w-11 shrink-0 items-center justify-center sm:h-9 sm:w-14">
          <AnimatePresence>
            {isPlaying && (
              <>
                <motion.span
                  initial={{ opacity: 0, y: 2, x: -2, scale: 0.7 }}
                  animate={{ opacity: [0, 1, 0], y: -14, x: -5, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute -top-1.5 left-2 text-[10px] font-bold text-[#E5C675] sm:text-xs"
                >
                  ♪
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 2, x: 2, scale: 0.7 }}
                  animate={{ opacity: [0, 1, 0], y: -16, x: 5, scale: 1.05 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 2.1,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute -top-1.5 right-2 text-[10px] font-bold text-[#FFF3C4] sm:text-xs"
                >
                  ♫
                </motion.span>
              </>
            )}
          </AnimatePresence>

          <motion.svg
            animate={isPlaying ? { y: [0, -1, 0] } : { y: 0 }}
            transition={{
              duration: 0.7,
              repeat: isPlaying ? Infinity : 0,
              ease: "easeInOut",
            }}
            viewBox="0 0 64 28"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            {/* ရှေ့မီး အလင်းတန်း (ဖွင့်ထားချိန်မှသာ လင်းလာမည်) */}
            {isPlaying && (
              <motion.polygon
                animate={{ opacity: [0.55, 0.9, 0.55] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                points="55,15 65,11 65,21 55,18"
                fill="#FFF3C4"
              />
            )}

            {/* ကုန်တင်ဘောက်စ် (Cargo Box) */}
            <rect
              x="5"
              y="4"
              width="34"
              height="15"
              rx="2"
              fill={isPlaying ? "#244738" : "#1E3B2F"}
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.4"
            />
            <line
              x1="8"
              y1="11.5"
              x2="36"
              y2="11.5"
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.2"
            />

            {/* ရှေ့ခေါင်းခန်း (Truck Cab) */}
            <path
              d="M41 7.5H48.5C50 7.5 51.2 8.3 52 9.6L55 13.5C55.6 14.3 56 15.3 56 16.4V18C56 18.6 55.5 19 54.8 19H41V7.5Z"
              fill={isPlaying ? "#1B362A" : "#172F25"}
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.4"
            />
            <path
              d="M45.5 9H48.4C49.3 9 50.1 9.5 50.6 10.3L52.6 13H45.5V9Z"
              fill="#FAF6EE"
              fillOpacity="0.9"
            />

            {/* ရှေ့မီးလုံး */}
            <circle
              cx="55.2"
              cy="16.2"
              r="1.4"
              fill={isPlaying ? "#FFFDF5" : "#C6A25A"}
            />

            {/* ဘီး ၃ ဘီး */}
            <circle
              cx="13"
              cy="20"
              r="3.4"
              fill="#1A1613"
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.3"
            />
            <circle cx="13" cy="20" r="1.2" fill="#FAF6EE" />

            <circle
              cx="22"
              cy="20"
              r="3.4"
              fill="#1A1613"
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.3"
            />
            <circle cx="22" cy="20" r="1.2" fill="#FAF6EE" />

            <circle
              cx="49"
              cy="20"
              r="3.4"
              fill="#1A1613"
              stroke={isPlaying ? "#E5C675" : "#C6A25A"}
              strokeWidth="1.3"
            />
            <circle cx="49" cy="20" r="1.2" fill="#FAF6EE" />
          </motion.svg>
        </div>

        {/* အလယ် ရွှေရောင် မျဉ်းတိုလေး */}
        <span
          className={`h-3.5 w-[1px] transition-colors sm:h-5 ${
            isPlaying ? "bg-[#E5C675]/45" : "bg-[#D8C7A8]"
          }`}
        />

        {/* ညာဘက် Equalizer Bars / Play Icon */}
        <div className="flex items-center gap-1.5 text-left sm:gap-2">
          {isPlaying ? (
            <>
              <span className="flex h-2.5 items-end gap-[2px] sm:h-3">
                {[0, 1, 2].map((idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      height:
                        idx === 1
                          ? ["35%", "100%", "45%", "90%", "35%"]
                          : ["80%", "30%", "95%", "40%", "80%"],
                    }}
                    transition={{
                      duration: 1.1,
                      delay: idx * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-[2px] rounded-full bg-[#E5C675]"
                  />
                ))}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FAF6EE] sm:inline">
                {SONG_TITLE}
              </span>
            </>
          ) : (
            <>
              <span className="text-[9px] leading-none text-[#8E6E35] transition-transform group-hover:scale-125 sm:text-[8px]">
                ▶
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5C4D3C] sm:inline">
                PLAY SONG
              </span>
            </>
          )}
        </div>
      </motion.button>
    </>
  );
}