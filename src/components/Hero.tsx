"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { useContact } from "@/context/ContactContext";

export default function Hero() {
  const { openContactModal } = useContact();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] flex items-center px-8 md:px-20 py-32 overflow-hidden bg-dark"
    >
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        {/* Left Content */}
        <div className="flex flex-col gap-8 order-2 lg:order-1">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="text-6xl md:text-8xl xl:text-9xl font-serif text-beige uppercase leading-[0.85]"
            >
              Votre Toiture. <br />
              <span className="text-gold">Notre Métier.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-lg md:text-xl text-beige/70 max-w-md font-sans"
          >
            De la simple réparation à la rénovation complète. Une intervention rapide et soignée pour protéger votre habitation longuement. Devis gratuit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <MagneticButton strength={20}>
              <button 
                onClick={openContactModal}
                className="px-10 py-5 bg-gold text-dark rounded-full font-sans font-bold hover:bg-beige transition-colors duration-300 uppercase tracking-widest"
              >
                Demander un devis gratuit
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Image with Mask & Parallax */}
        <div className="relative h-[60vh] lg:h-[80vh] w-full order-1 lg:order-2 flex justify-center items-center">
          <motion.div
            style={{ y }}
            className="relative w-full h-full"
          >
            {/* Geometric Mask Container */}
            <div className="w-full h-full rounded-[40px] overflow-hidden border border-gold/20 p-2 lg:rotate-2">
              <div className="w-full h-full relative rounded-[32px] overflow-hidden group">
                <Image
                  src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=1600&q=80"
                  alt="Modern Roofing"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/0 transition-colors duration-500" />
              </div>
            </div>

            {/* Added geometric decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-r border-t border-gold opacity-30 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-l border-b border-gold opacity-30 pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -z-0" />
    </section>
  );
}
