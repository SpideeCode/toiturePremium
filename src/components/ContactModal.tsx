"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone, Mail, User, CheckCircle2 } from "lucide-react";
import { useContact } from "@/context/ContactContext";
import MagneticButton from "./MagneticButton";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactModal() {
  const { isOpen, closeContactModal } = useContact();
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formspree.io/f/mpqjkrje", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  const resetAndClose = () => {
    closeContactModal();
    // Reset status after modal close animation
    setTimeout(() => setStatus("idle"), 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-dark/90 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[90vh] bg-beige rounded-[24px] md:rounded-[32px] overflow-y-auto shadow-2xl flex flex-col md:flex-row"
          >
            {/* Left Side - Info */}
            <div className="bg-gold p-6 md:p-12 text-dark md:w-2/5 flex flex-col justify-between shrink-0">
              <div className="mb-8 md:mb-0">
                <h2 className="text-2xl md:text-3xl font-serif uppercase leading-tight mb-4 md:mb-6">
                  Parlons de votre <span className="italic">projet</span>
                </h2>
                <p className="text-[10px] md:text-sm opacity-80 uppercase tracking-widest leading-relaxed">
                  Que ce soit pour une rénovation, une réparation ou un devis, nous sommes à votre écoute.
                </p>
              </div>
              
              <div className="space-y-3 md:space-y-4 text-[10px] md:text-xs font-bold tracking-widest uppercase">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-dark/10 flex items-center justify-center">
                    <Phone size={12} className="md:w-3.5 md:h-3.5" />
                  </div>
                  <span>Expertise Rapide</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-dark/10 flex items-center justify-center">
                    <Mail size={12} className="md:w-3.5 md:h-3.5" />
                  </div>
                  <span>Devis Gratuit</span>
                </div>
              </div>
            </div>

            {/* Right Side - Form or Success */}
            <div className="p-6 md:p-12 md:w-3/5 relative flex flex-col justify-center min-h-[400px]">
              <button
                onClick={resetAndClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-dark opacity-30 hover:opacity-100 transition-opacity z-10"
              >
                <X size={20} className="md:w-6 md:h-6" />
              </button>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col items-center text-center space-y-6"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gold rounded-full flex items-center justify-center text-dark">
                      <CheckCircle2 size={32} className="md:w-10 md:h-10" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif uppercase text-dark">Envoi Réussi !</h3>
                    <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-dark/80">
                      Nous vous contacterons dans les meilleurs délais pour discuter de votre projet.
                    </p>
                    <button
                      onClick={resetAndClose}
                      className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest border-b border-dark/20 pb-1 hover:border-gold transition-colors"
                    >
                      Fermer la fenêtre
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 md:space-y-8"
                  >
                    <div className="space-y-2 md:space-y-3">
                      <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-dark/70 flex items-center gap-2">
                        <User size={10} className="md:w-3" /> Nom Complet
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full bg-dark/5 border-b border-dark/20 py-3 md:py-4 px-4 md:px-6 outline-none focus:border-gold transition-colors font-sans text-xs md:text-sm uppercase tracking-wider text-dark placeholder:text-dark/30"
                        placeholder="VOTRE NOM"
                      />
                    </div>

                    <div className="space-y-2 md:space-y-3">
                      <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-dark/70 flex items-center gap-2">
                        <Mail size={10} className="md:w-3" /> Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-dark/5 border-b border-dark/20 py-3 md:py-4 px-4 md:px-6 outline-none focus:border-gold transition-colors font-sans text-xs md:text-sm uppercase tracking-wider text-dark placeholder:text-dark/30"
                        placeholder="VOTRE@EMAIL.COM"
                      />
                    </div>

                    <div className="space-y-2 md:space-y-3">
                      <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-dark/70 flex items-center gap-2">
                        <Phone size={10} className="md:w-3" /> Téléphone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full bg-dark/5 border-b border-dark/20 py-3 md:py-4 px-4 md:px-6 outline-none focus:border-gold transition-colors font-sans text-xs md:text-sm uppercase tracking-wider text-dark placeholder:text-dark/30"
                        placeholder="VOTRE NUMÉRO"
                      />
                    </div>

                    <div className="space-y-2 md:space-y-3">
                      <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-dark/70 flex items-center gap-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={3}
                        className="w-full bg-dark/5 border-b border-dark/20 py-3 md:py-4 px-4 md:px-6 outline-none focus:border-gold transition-colors font-sans text-xs md:text-sm uppercase tracking-wider resize-none text-dark placeholder:text-dark/30"
                        placeholder="VOTRE PROJET EN QUELQUES MOTS..."
                      />
                    </div>

                    <div className="pt-2 md:pt-4">
                      <MagneticButton strength={15} className="w-full">
                        <button
                          type="submit"
                          disabled={status === "loading"}
                          className="w-full bg-dark text-beige py-3 md:py-4 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-3 hover:bg-gold hover:text-dark transition-colors duration-500 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {status === "loading" ? (
                            "ENVOI EN COURS..."
                          ) : (
                            <>
                              ENVOYER LE MESSAGE
                              <Send size={12} className="md:w-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </>
                          )}
                        </button>
                      </MagneticButton>
                    </div>
                    
                    {status === "error" && (
                      <p className="text-[9px] md:text-[10px] text-red-500 font-bold uppercase text-center tracking-widest mt-2">
                        Une erreur est survenue. Veuillez réessayer.
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
