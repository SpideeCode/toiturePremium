"use client";

import { motion } from "framer-motion";
import { Send, ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Footer() {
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
            PARLONS DE VOTRE PROJET
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-[8vw] font-serif uppercase leading-none mb-20 text-center"
          >
            Prêt à <span className="italic text-gold">élever</span> <br className="hidden md:block" /> votre horizon ?
          </motion.h2>

          <MagneticButton strength={30}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center justify-center gap-4 bg-dark text-beige px-16 py-8 rounded-full text-xl font-bold uppercase tracking-widest overflow-hidden transition-all duration-500"
            >
              <span className="relative z-10">NOUS APPELER</span>
              <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" size={24} />
              
              {/* Hover Background Layer */}
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76, 0, 0.24, 1]" />
            </motion.button>
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 border-t border-dark/10 pt-16">
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-12 md:gap-24 uppercase tracking-[0.2em] font-sans text-sm font-bold opacity-60">
            <a href="#work" className="hover:text-gold transition-colors">PROJETS</a>
            <a href="#services" className="hover:text-gold transition-colors">EXPERTISE</a>
            <a href="#about" className="hover:text-gold transition-colors">À PROPOS</a>
            <a href="#contact" className="hover:text-gold transition-colors">CONTACT</a>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start md:items-end">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-30">Newsletter</h4>
            <form className="relative w-full max-w-sm flex items-center border-b border-dark/20 pb-2 group focus-within:border-gold transition-colors">
              <input 
                type="email" 
                placeholder="VOTRE EMAIL" 
                className="bg-transparent border-none outline-none w-full uppercase tracking-widest text-xs py-2 pr-12"
              />
              <button type="submit" className="absolute right-0 hover:text-gold transition-colors">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full pt-16 mt-16 border-t border-dark/5 text-[10px] tracking-[0.3em] uppercase opacity-30">
          <span>© 2024 TOITURE PRESTIGE BRUXELLES. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-gold transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
