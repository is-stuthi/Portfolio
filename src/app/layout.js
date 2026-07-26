// src/app/layout.js
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.role}`,
  description: portfolioData.personal.bio,
  metadataBase: new URL("https://your-domain-here.vercel.app"),
  openGraph: {
    title: portfolioData.personal.name,
    description: portfolioData.personal.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-cyan-400/20">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
