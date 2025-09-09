import "./globals.css";
import type { Metadata } from "next";
import { UnifrakturMaguntia } from "next/font/google";

const blackletter = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-blackletter"
});

export const metadata: Metadata = {
  title: "Saints & Shadows",
  description: "Dark, grungy, Christian streetwear.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${blackletter.variable} font-sans`}>
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
