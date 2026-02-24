import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import FullscreenMenu from "@/components/FullscreenMenu";
import Header from "@/components/Header";
import { ContactProvider } from "@/context/ContactContext";
import ContactModal from "@/components/ContactModal";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toiture Premium | Rénovation, Réparation & Entretien",
  description: "Votre expert en toiture pour tout dépannage urgent, rénovation complète, isolation et réparation de fuites. Devis gratuit pour tous types de toits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased relative`}
      >
        <ContactProvider>
          <Header />
          <CustomCursor />
          <FullscreenMenu />
          <SmoothScroll>
            {children}
          </SmoothScroll>
          <ContactModal />
        </ContactProvider>
      </body>
    </html>
  );
}
