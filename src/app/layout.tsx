import type { Metadata } from "next";
import { Cinzel, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pyramid Explorer — An Immersive Journey into Ancient Egypt",
    template: "%s | Pyramid Explorer",
  },
  description:
    "Explore the Great Pyramids of Giza, inspect Khufu's interior chambers in interactive 3D, study Fourth Dynasty construction logistics, and experience 4,500 years of archaeological history.",
  keywords: [
    "Great Pyramid of Giza",
    "Khufu",
    "Khafre",
    "Menkaure",
    "Great Sphinx",
    "3D Giza Explorer",
    "Ancient Egypt Architecture",
    "ScanPyramids",
    "Wadi al-Jarf Merer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${inter.variable} ${cormorant.variable} dark`}
    >
      <body className="font-sans bg-obsidian text-warmwhite antialiased min-h-screen flex flex-col selection:bg-gold/30 selection:text-warmwhite">
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
