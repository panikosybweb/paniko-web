"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, MapPin } from "lucide-react";
import { cn, getWhatsAppLink } from "@/lib/utils";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const navLinks = [
  { label: "Menú", href: "#menu" },
  { label: "Destacados", href: "#destacados" },
  { label: "Historia", href: "#historia" },
  { label: "Ubicación", href: "#ubicacion" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out",
        scrolled
          ? "bg-[#0D0B0E]/90 backdrop-blur-xl border-b border-[#1E1A24]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo with flipped K */}
          <a href="#" className="relative z-10 flex items-center gap-2">
            <img src="/images/logo.jpeg" alt="Paniko" className="h-7 sm:h-8 w-auto rounded" />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium text-white/40 hover:text-white transition-colors duration-200 tracking-[0.15em] uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="#ubicacion"
              className="flex items-center gap-1.5 text-white/40 hover:text-white border border-[#1E1A24] hover:border-paniko/30 text-[11px] font-medium px-4 py-2 rounded-full transition-all duration-200 ease-out"
            >
              <MapPin size={13} />
              Cómo llegar
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-paniko hover:bg-paniko-light text-white text-[11px] font-bold px-5 py-2 rounded-full transition-all duration-200 ease-out"
            >
              <MessageCircle size={13} />
              Pedir ahora
            </a>
          </div>

          {/* Mobile hamburger - now purple when open */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "md:hidden relative z-10 p-2 border rounded-lg transition-all duration-200 ease-out",
              isOpen
                ? "bg-paniko border-paniko"
                : "bg-[#151218] border-[#1E1A24]"
            )}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1 w-4">
              <span className={cn(
                "block h-0.5 rounded-full transition-all duration-200 ease-out origin-center",
                isOpen
                  ? "bg-white rotate-45 translate-y-[5px]"
                  : "bg-white/70"
              )} />
              <span className={cn(
                "block h-0.5 rounded-full transition-all duration-200 ease-out",
                isOpen
                  ? "bg-white opacity-0"
                  : "bg-white/70"
              )} />
              <span className={cn(
                "block h-0.5 rounded-full transition-all duration-200 ease-out origin-center",
                isOpen
                  ? "bg-white -rotate-45 -translate-y-[5px]"
                  : "bg-white/70"
              )} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="md:hidden fixed inset-0 top-0 bg-[#0D0B0E]/98 backdrop-blur-xl z-40"
          >
            <div className="flex flex-col items-center justify-center h-full gap-7">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 p-2 bg-paniko border border-paniko rounded-lg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <img src="/images/logo.jpeg" alt="Paniko" className="h-10 w-auto rounded mb-2" />
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: easeOutExpo }}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-2xl text-white tracking-tight"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2.5 mt-2">
                <motion.a
                  href="#ubicacion"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4, ease: easeOutExpo }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-white/60 border border-[#1E1A24] font-medium py-3 px-7 rounded-full text-sm text-center justify-center"
                >
                  <MapPin size={16} />
                  Cómo llegar
                </motion.a>
                <motion.a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4, ease: easeOutExpo }}
                  className="flex items-center gap-2 bg-paniko text-white font-bold py-3 px-7 rounded-full text-sm text-center justify-center"
                >
                  <MessageCircle size={16} />
                  Pedir por WhatsApp
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
