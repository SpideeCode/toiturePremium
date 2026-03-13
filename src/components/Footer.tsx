"use client";

import { motion } from "framer-motion";
import { Send, ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useContact } from "@/context/ContactContext";

export default function Footer() {
  const { openContactModal } = useContact();
  return (
    <footer
      id="contact"
      className="bg-beige pt-32 pb-16 px-8 md:px-20 text-dark overflow-hidden"
      data-theme="light"
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-32">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold tracking-[0.5em] uppercase text-sm mb-12"
          >
            PLANIFIER UNE RENCONTRE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-[8vw] font-serif uppercase leading-none mb-20 text-center"
          >
            Besoin d'<span className="italic text-gold">experts</span> <br className="hidden md:block" /> pour votre projet immobilier ?
          </motion.h2>

          <MagneticButton strength={30}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openContactModal}
              className="group relative flex items-center justify-center gap-4 bg-dark text-beige px-16 py-8 rounded-full text-xl font-bold uppercase tracking-widest overflow-hidden transition-all duration-500"
            >
              <span className="relative z-10">NOUS CONTACTER</span>
              <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" size={24} />

              {/* Hover Background Layer */}
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />
            </motion.button>
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 border-t border-dark/10 pt-16">
          <div className="lg:col-span-12 flex flex-col md:flex-row gap-12 md:gap-24 uppercase tracking-[0.2em] font-sans text-sm font-bold opacity-60">
            <a href="#work" className="hover:text-gold transition-colors">PROPRIÉTÉS</a>
            <a href="#services" className="hover:text-gold transition-colors">EXPERTISE</a>
            <a href="#about" className="hover:text-gold transition-colors">NOTRE MAISON</a>
            <a href="#contact" className="hover:text-gold transition-colors">CONTACT</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full pt-16 mt-16 border-t border-dark/5 text-[10px] tracking-[0.3em] uppercase opacity-30">
          <span>© 2024 IMMOBILIER PRESTIGE. TOUS DROITS RÉSERVÉS.</span>
          <span className="mt-4 md:mt-0">
            SITE RÉALISÉ PAR{" "}
            <a 
              href="https://www.webora-da.be" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-gold transition-colors decoration-gold underline-offset-4 hover:underline"
            >
              WEBORA-DA
            </a>
          </span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-gold transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
