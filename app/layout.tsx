import type { Metadata } from "next";
import localFont from "next/font/local";
import { Open_Sans, DM_Mono, Sen } from "next/font/google";
import "./globals.css";

const clash = localFont({
  src: [
    { path: "../public/fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "../public/fonts/ClashDisplay-600.woff2", weight: "600" },
    { path: "../public/fonts/ClashDisplay-700.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const sen = Sen({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://digvijayshelar.com"),
  title: "Digvijay Portfolio",
  description: "Digvijay Shelar, product designer. Crafts trustworthy experiences and designs with code using modern AI workflows.",
  icons: { icon: "/media/favicon.png", apple: "/media/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${openSans.variable} ${dmMono.variable} ${sen.variable}`}>
      <body>{children}</body>
    </html>
  );
}
