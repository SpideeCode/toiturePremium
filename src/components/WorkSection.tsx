"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Rénovation Toiture Tuiles",
    category: "Toiture Inclinée & Tuiles",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    color: "#D4AF37",
  },
  {
    title: "Réparation Urgente",
    category: "Intervention Rapide",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80",
    color: "#B4975A",
  },
  {
    title: "Isolation Toit Plat",
    category: "Rénovation Énergétique",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=80",
    color: "#8B7355",
  },
];

const ProjectCard = ({
  project,
  index,
  progress,
  total
}: {
  project: typeof projects[0];
  index: number;
  progress: any;
  total: number
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // We split the progress into 'stay' parts and 'transition' parts
  // so each item stays on screen for the exactly same amount of scroll
  const stayParts = 2; // Time the card stays static
  const transitionParts = 1; // Time the next card takes to slide over it
  const totalParts = total * stayParts + (total - 1) * transitionParts;

  const S = stayParts / totalParts;
  const T = transitionParts / totalParts;

  const cardStart = index * (S + T);
  const transitionStart = cardStart - T;
  const transitionEnd = cardStart;
  const stayEnd = cardStart + S;

  // y: coming from bottom
  const y = useTransform(progress, [transitionStart, transitionEnd], ["100%", "0%"]);

  // scaleDown: shrink gently while the NEXT card comes in
  const scale = useTransform(progress, [stayEnd, stayEnd + T], [1, 0.9]);

  // Aggressive opacity: fade to 0 when the next card is almost fully in
  const opacity = useTransform(progress, [stayEnd + T * 0.8, stayEnd + T], [1, index === total - 1 ? 1 : 0]);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <motion.div
      style={{
        y: index === 0 ? 0 : y,
        scale,
        opacity,
        zIndex: index + 10,
      }}
      className="absolute inset-0 h-screen w-full bg-dark flex items-center justify-center overflow-hidden border-t border-white/10"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 z-0 scale-110">
        <Image
          src={project.image}
          alt={project.title}
          fill
          unoptimized
          sizes="100vw"
          className="object-cover transition-transform duration-1000 ease-out"
          style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
      </div>

      {/* Project Info - Bottom Left as requested */}
      <div className="container relative z-10 w-full h-full p-8 md:p-20 flex flex-col justify-end items-start text-left">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold font-sans tracking-[0.3em] uppercase text-sm mb-4 block"
          >
            {project.category}
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-8xl xl:text-9xl font-serif text-white uppercase leading-none mb-8"
          >
            {project.title}
          </motion.h3>
        </div>
      </div>

      {/* Floating 'More' Button (Magnetic) */}
      <motion.div
        style={{
          left: mouseX,
          top: mouseY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0,
        }}
        className="pointer-events-none fixed z-20 w-32 h-32 bg-gold/90 text-dark rounded-full flex flex-col items-center justify-center font-bold text-sm tracking-widest backdrop-blur-md border border-white/20 shadow-2xl"
      >
        <span>VOIR</span>
        <ArrowUpRight size={20} className="mt-1" />
      </motion.div>
    </motion.div>
  );
};

export default function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative bg-dark w-full"
      style={{ height: `calc(${projects.length * 125}vh + 25vh)` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Sticky Title */}
        <div className="absolute top-0 left-0 h-40 w-full flex items-center px-8 md:px-20 z-[100] pointer-events-none">
          <h2 className="text-2xl font-sans text-white/40 uppercase tracking-[0.5em] font-light">
            PROJETS SÉLECTIONNÉS
          </h2>
        </div>

        {/* Project list stack */}
        <div className="relative w-full h-full">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              progress={scrollYProgress}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
