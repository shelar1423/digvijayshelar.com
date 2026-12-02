import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://digvijayshelar.com"),
  title: "Digvijay Portfolio",
  description:
    "Digvijay Shelar, product designer. Crafts trustworthy experiences and designs with code using modern AI workflows.",
  icons: { icon: "/media/favicon.png", apple: "/media/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
