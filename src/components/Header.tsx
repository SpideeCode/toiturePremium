"use client";

import { motion } from "framer-motion";
import { useContact } from "@/context/ContactContext";
import MagneticButton from "./MagneticButton";

export default function Header() {
  const { openContactModal } = useContact();

  return (
    <header className="fixed top-0 left-0 w-full z-[1002] px-8 md:px-20 py-8 flex justify-between items-center pointer-events-none">
      {/* Empty div for spacing, logo is handled by FullscreenMenu or assumed elsewhere */}
      <div />

      <div className="pointer-events-auto">
        <MagneticButton strength={15}>
          <button
            onClick={openContactModal}
            className="px-8 py-3 bg-gold text-dark border border-gold hover:bg-transparent hover:text-gold transition-all duration-500 rounded-full font-sans font-bold text-xs uppercase tracking-widest"
          >
            Contact
          </button>
        </MagneticButton>
      </div>
    </header>
  );
}
