"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const services = [
  {
    title: "Dépannage & Fuites",
    description: "Intervention d'urgence pour localiser et réparer vos fuites d'eau, tuiles détériorées et problèmes d'infiltrations.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  },
  {
    title: "Rénovation Complète",
    description: "Refonte totale de votre toiture (tuiles, ardoises, plate) pour assurer durabilité et étanchéité optimale.",
    image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=1200&q=80",
  },
  {
    title: "Isolation de Toiture",
    description: "Réduisez vos factures grâce à une isolation normée et performante, pour de vraies économies d'énergie.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
  },
  {
    title: "Entretien & Démoussage",
    description: "Nettoyage en profondeur, traitement anti-mousse et vérification des corniches pour prolonger la vie de votre toit.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-beige py-32 px-8 md:px-20 text-dark"
      data-theme="light"
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-24 max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold tracking-widest text-sm uppercase mb-4"
          >
            NOTRE EXPERTISE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif uppercase leading-tight"
          >
            L'expertise au service de votre toit, pour tous vos besoins.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-8 border border-dark/5 shadow-sm">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/0 transition-colors duration-500" />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif mb-4 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-dark/70 font-sans leading-relaxed text-lg max-w-md">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative center line */}
      <div className="hidden md:block absolute left-1/2 bottom-0 w-px h-24 bg-dark/10 transform -translate-x-1/2" />
    </section>
  );
}
