"use client";
import { InvitationCard } from "@/components/InvitationCard";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BlessingMessage } from "@/components/BlessingMessage";
import { Countdown } from "@/components/Countdown";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { Hero } from "@/components/Hero";
import { LanguageProvider, useLanguage } from "@/components/LanguageContext";
import { LoveNote } from "@/components/LoveNote";
import { MusicPlayer } from "@/components/MusicPlayer";
import { OurStory } from "@/components/OurStory";
import { PhotoAlbum } from "@/components/PhotoAlbum";
import { Rsvp } from "@/components/Rsvp";
import { Venue } from "@/components/Venue";
import { WeddingGift } from "@/components/WeddingGift";
import { Footer } from "@/components/Footer";

function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const { language } = useLanguage();

  // စာအိတ်မပွင့်မချင်း အောက်သို့ Scroll ဆွဲမရအောင် ထိန်းထားမည်
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  return (
    <main lang={language === "my" ? "my" : "en"}>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&family=Pinyon+Script&display=swap");
      `}</style>

      {/* စာအိတ်ပွင့်သည်နှင့် မှိန်ပျောက်ပြီး ခန်းမ Hero ကို လွှဲပေးမည့် Intro */}
      <AnimatePresence>
        {!opened && (
          <EnvelopeIntro key="envelope" onOpen={() => setOpened(true)} />
        )}
      </AnimatePresence>

      {/* စာအိတ်ပွင့်သည်နှင့် လမ်းလျှောက်ဝင်သွားသလို Zoom-in ဝင်ပြီး Hero ပေါ်လာမည် */}
      <Hero isRevealed={opened} />

      {opened && (
        <>
          <Countdown />
          <OurStory />
          <InvitationCard />
          <Venue />
          <PhotoAlbum />
          <WeddingGift />
          <Rsvp />
          <BlessingMessage />
          <LoveNote />
          <Footer />
          <footer className="studio-footer">
            <div className="flex flex-col items-center justify-center gap-1">
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#8E6E35",
                }}
              >
                Design by
              </span>
              <span
                className="footer-monogram"
                style={{
                  fontFamily: "'Monsieur La Doulaise', 'Pinyon Script', cursive",
                  fontSize: "3.8rem",
                  fontWeight: 400,
                  lineHeight: 1.05,
                  letterSpacing: "0.02em",
                  color: "#2E4A3E",
                  textTransform: "none",
                }}
              >
                Surprise
              </span>
            </div>
            <p>Crafted by Golden Hour Digital Wedding Studio</p>
            <span>Custom Bespoke Edition · Yangon, Myanmar</span>
          </footer>
        </>
      )}

      <MusicPlayer active={opened} />
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <InvitationExperience />
    </LanguageProvider>
  );
}