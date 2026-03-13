"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const certifications = [
  { name: "LUXURY ESTATE" },
  { name: "CHRISTIE'S" },
  { name: "SOTHEBY'S" },
  { name: "LEADING RE" },
];

export default function KudosSection() {
  return (
    <section
      id="about"
      className="bg-dark py-32 md:py-48 px-8 md:px-20 text-white overflow-hidden"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col mb-24"
        >
          <span className="text-gold tracking-[0.4em] uppercase text-sm mb-6">RECOMMANDATIONS</span>
          <h2 className="text-6xl md:text-8xl xl:text-[10rem] font-serif uppercase leading-[0.9] max-w-4xl">
            La confiance de nos <span className="text-gold">clients</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <Quote className="text-gold opacity-50" size={60} />
            <p className="text-3xl md:text-4xl font-serif italic text-white/90 leading-snug">
              "Une équipe hyper réactive, discrète et professionnelle. Ils ont trouvé notre propriété de rêve en un temps record, un accompagnement sur-mesure exceptionnel. Nous recommandons les yeux fermés."
            </p>
            <div className="flex flex-col">
              <span className="text-xl font-bold uppercase tracking-widest">Marie & Thomas</span>
              <span className="text-white/50 uppercase tracking-widest text-sm">Acquéreurs d'une propriété d'exception</span>
            </div>
          </motion.div>

          {/* Detail Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="lg:col-span-5 relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
              alt="Architectural Detail"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Certifications Logo Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-32 pt-16 border-t border-white/10 flex flex-wrap items-center justify-between gap-12 opacity-60 grayscale brightness-200"
        >
          {certifications.map((cert) => (
            <div key={cert.name} className="flex items-center justify-center">
              <span className="text-xl md:text-2xl font-sans font-black tracking-tighter opacity-40 hover:opacity-100 transition-opacity duration-500 cursor-default">
                {cert.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
