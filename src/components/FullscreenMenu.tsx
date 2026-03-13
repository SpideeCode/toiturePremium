"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";
import MagneticButton from "./MagneticButton";

const menuLinks = [
  { name: "PROPRIÉTÉS", href: "#work" },
  { name: "NOTRE EXPERTISE", href: "#services" },
  { name: "NOTRE MAISON", href: "#about" },
  { name: "CONTACT", href: "#contact" },
];

export default function FullscreenMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[1001]">
        <MagneticButton strength={20}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-16 h-16 bg-beige text-dark rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </MagneticButton>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 50% 0%)" }}
            animate={{ clipPath: "circle(150% at 50% 0%)" }}
            exit={{ clipPath: "circle(0% at 50% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-dark z-[1000] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {menuLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="text-6xl md:text-8xl font-serif text-white hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
