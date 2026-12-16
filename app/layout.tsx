import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Maung Dithar Kyaw & Dr. Nay Yee Yee Htoo — Wedding Reception Invitation",
  description:
    "Together with their parents, Maung Dithar Kyaw and Dr. Nay Yee Yee Htoo cordially invite you to celebrate their Wedding Reception at Lotte Hotel Yangon on Sunday, January 03, 2027.",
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