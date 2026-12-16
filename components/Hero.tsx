"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface HeroProps {
  isRevealed?: boolean;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ isRevealed = true }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-between overflow-hidden bg-[#ECE5D8] px-3 pt-5 pb-3 text-center sm:aspect-[16/9] sm:px-4 sm:pt-10 sm:pb-6 md:aspect-auto md:min-h-screen md:pt-28 md:pb-12"
    >
      {/* ၁။ ဝါးနေရာမှ ကြည်လင်လာပြီး ခန်းမထဲ တည့်တည့် လမ်းလျှောက်တိုးဝင်သွားသလို Zoom-in ဝင်မည့် နောက်ခံပုံ */}
      <motion.div
        initial={{
          scale: 1.0,
          y: 8,
          filter: "blur(12px) brightness(1.06)",
        }}
        animate={
          isRevealed
            ? {
                scale: 1.1,
                y: 0,
                filter: "blur(0px) brightness(1)",
              }
            : {
                scale: 1.0,
                y: 8,
                filter: "blur(12px) brightness(1.06)",
              }
        }
        transition={{
          scale: { duration: 6.0, ease: LUXURY_EASE },
          y: { duration: 6.0, ease: LUXURY_EASE },
          filter: { duration: 2.4, delay: 0.25, ease: "easeOut" },
        }}
        style={{
          backgroundImage: `url("/hero-bg.jpg")`,
          transformOrigin: "50% 45%",
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform"
      />

      {/* ၂။ ဖုံးအုပ်ထားသော မြူခိုးအငွေ့များ ဘယ်ညာသို့ လွင့်ပါးကွယ်ပျောက်သွားမည့် Veil */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 1 }}
          animate={isRevealed ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 2.0, delay: 0.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-[#FAF6EE]"
        />

        <motion.div
          initial={{ x: "0%", opacity: 1, scale: 1.1 }}
          animate={
            isRevealed
              ? { x: "-55%", opacity: 0, scale: 1.35 }
              : { x: "0%", opacity: 1, scale: 1.1 }
          }
          transition={{ duration: 2.6, delay: 0.15, ease: LUXURY_EASE }}
          style={{
            background:
              "radial-gradient(circle at 60% 50%, rgba(255,253,249,0.98) 0%, rgba(250,246,238,0.92) 52%, rgba(250,246,238,0) 100%)",
          }}
          className="absolute -top-20 -left-24 h-[130%] w-[85vw] rounded-full blur-3xl"
        />

        <motion.div
          initial={{ x: "0%", opacity: 1, scale: 1.1 }}
          animate={
            isRevealed
              ? { x: "55%", opacity: 0, scale: 1.35 }
              : { x: "0%", opacity: 1, scale: 1.1 }
          }
          transition={{ duration: 2.6, delay: 0.15, ease: LUXURY_EASE }}
          style={{
            background:
              "radial-gradient(circle at 40% 50%, rgba(255,252,244,0.98) 0%, rgba(246,239,226,0.92) 52%, rgba(250,246,238,0) 100%)",
          }}
          className="absolute -top-20 -right-24 h-[130%] w-[85vw] rounded-full blur-3xl"
        />
      </div>

      {/* ၃။ အငွေ့များ ကွယ်ပျောက်သွားချိန် ပန်းမုခ်ဦးအလယ်တွင် လင်းလာမည့် Soft Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2, delay: 1.6, ease: LUXURY_EASE }}
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 50% 38%, rgba(255, 253, 249, 0.86) 0%, rgba(255, 253, 249, 0.42) 58%, rgba(255, 253, 249, 0) 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* ၄။ အငွေ့များ ပြယ်သွားပြီးမှ တစ်ကြောင်းချင်း ပေါ်လာမည့် စုံတွဲအမည်နှင့် နေ့ရက် */}
      <div className="relative z-10 mx-auto mt-1 flex w-full max-w-2xl flex-col items-center justify-center text-center sm:mt-3 md:mt-4">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 1.9, ease: LUXURY_EASE }}
          className="text-[7px] font-medium uppercase tracking-[0.26em] text-[#4A3F35] sm:text-[10px] md:text-xs md:tracking-[0.34em]"
        >
          {t("TOGETHER WITH OUR FAMILIES", "နှစ်ဖက်သောမိဘများနှင့်အတူ")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={
            isRevealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.96 }
          }
          transition={{ duration: 1.0, delay: 2.2, ease: LUXURY_EASE }}
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            textShadow: "0 2px 18px rgba(255, 253, 249, 0.98)",
          }}
          className="mt-1 text-2xl font-normal leading-tight text-[#1E3B2F] sm:mt-2 sm:text-4xl md:mt-3.5 md:text-6xl"
        >
          {t("Maung Dithar Kyaw", "မောင်ဒီသာကျော်")}
        </motion.h1>

        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={
            isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
          }
          transition={{ duration: 0.8, delay: 2.5, ease: LUXURY_EASE }}
          style={{
            fontFamily: "'Pinyon Script', cursive",
            textShadow: "0 2px 14px rgba(255, 253, 249, 0.98)",
          }}
          className="my-0 text-sm text-[#6E5A47] sm:text-xl md:my-0.5 md:text-3xl"
        >
          &amp;
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={
            isRevealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.96 }
          }
          transition={{ duration: 1.0, delay: 2.75, ease: LUXURY_EASE }}
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            textShadow: "0 2px 18px rgba(255, 253, 249, 0.98)",
          }}
          className="text-2xl font-normal leading-tight text-[#1E3B2F] sm:text-4xl md:text-6xl"
        >
          {t("Dr. Nay Yee Yee Htoo", "ဒေါက်တာနေရီရီထူး")}
        </motion.h1>

        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={
            isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
          }
          transition={{ duration: 0.6, delay: 3.05, ease: LUXURY_EASE }}
          className="mt-1 text-[8px] text-[#4A3F35] md:mt-2.5 md:text-[10px]"
        >
          ♥
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 3.25, ease: LUXURY_EASE }}
          style={{
            textShadow: "0 1px 12px rgba(255, 253, 249, 0.98)",
          }}
          className="mt-0.5 text-[7px] font-medium uppercase tracking-[0.22em] text-[#2A211C] sm:text-[10px] md:mt-2 md:text-xs md:tracking-[0.3em]"
        >
          {t(
            "SUNDAY, 3 JANUARY 2027",
            "တနင်္ဂနွေနေ့၊ ၃ ဇန်နဝါရီ ၂၀၂၇"
          )}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.85, delay: 3.5, ease: LUXURY_EASE }}
          style={{
            textShadow: "0 1px 12px rgba(255, 253, 249, 0.98)",
          }}
          className="mt-0.5 font-serif italic text-[8px] text-[#4A3F35] sm:text-xs md:mt-1 md:text-sm"
        >
          ◆ Lotte Hotel Yangon · 6 PM - 9 PM ◆
        </motion.p>
      </div>

      {/* ၅။ SCROLL Cue */}
      <motion.a
        initial={{ opacity: 0, y: 10 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.85, delay: 3.8, ease: LUXURY_EASE }}
        href="#countdown"
        className="relative z-10 mx-auto hidden flex-col items-center gap-2 text-[#FAF6EE] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] transition hover:opacity-80 md:flex"
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.34em]">
          {t("SCROLL", "အောက်သို့")}
        </span>
        <span className="h-7 w-[1px] bg-[#FAF6EE]/85" />
      </motion.a>
    </section>
  );
}