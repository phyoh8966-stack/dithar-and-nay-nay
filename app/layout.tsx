import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dithar-and-nay-nay-ficv.vercel.app"),
  title: "Dithar Kyaw & Dr. Nay Yee Yee Htoo — Wedding Reception Invitation",
  description:
    "Together with their parents, Dithar Kyaw and Dr. Nay Yee Yee Htoo cordially invite you to celebrate their Wedding Reception at Lotte Hotel Yangon on Sunday, January 03, 2027.",
  openGraph: {
    title: "Dithar Kyaw & Dr. Nay Yee Yee Htoo — Wedding Reception Invitation",
    description:
      "Together with their parents, Dithar Kyaw and Dr. Nay Yee Yee Htoo cordially invite you to celebrate their Wedding Reception at Lotte Hotel Yangon on Sunday, January 03, 2027.",
    url: "https://dithar-and-nay-nay-ficv.vercel.app",
    siteName: "Dithar & Nay Yee Wedding",
    images: [
      {
        url: "/album-1.jpg", // public ထဲမှာ ပုံအသစ် (ဥပမာ og-image.jpg) ထည့်ထားရင် "/og-image.jpg" လို့ ပြောင်းရေးပါ
        width: 1200,
        height: 630,
        alt: "Dithar Kyaw & Dr. Nay Yee Yee Htoo Wedding Reception Invitation",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dithar Kyaw & Dr. Nay Yee Yee Htoo — Wedding Reception Invitation",
    description:
      "Wedding Reception at Lotte Hotel Yangon · Sunday, January 03, 2027.",
    images: ["/album-1.jpg"], // အပေါ်က URL နဲ့ အတူတူထားပါ
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}