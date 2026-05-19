"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.08;

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex items-center justify-center">
      {/* Background image with 3D parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ perspective: "1000px" }}
      >
        <motion.img
          src="/images/cubanik.jpeg"
          alt="Paniko Cubanik"
          className="w-full h-full object-cover"
          loading="eager"
          animate={{
            rotateX: [0, 1, 0, -1, 0],
            rotateY: [0, -1, 0, 1, 0],
            scale: [1, 1.02, 1, 1.02, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-[#0D0B0E]/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-paniko/20 via-transparent to-[#0D0B0E]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(128,3,178,0.25)_0%,transparent_60%)]" />

      {/* Grain */}
      <div
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-paniko/30 rounded-full"
            style={{
              left: `${12 + i * 14}%`,
              top: `${20 + (i % 3) * 22}%`,
            }}
            animate={{
              y: [-25, 25, -25],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 sm:px-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stagger(0), duration: 0.5, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 border border-white/10 rounded-full px-5 py-2 backdrop-blur-sm bg-white/[0.03]"
          >
            <span className="w-2 h-2 bg-paniko rounded-full animate-pulse" />
            <span className="text-xs sm:text-sm text-white/60 font-medium tracking-[0.2em] uppercase">
              Bogotá, Colombia
            </span>
          </motion.div>

          {/* Headline with flipped K */}
          <div className="space-y-0">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: stagger(1), duration: 0.7, ease: easeOutExpo }}
              className="font-display text-[14vw] sm:text-[11vw] lg:text-[9vw] leading-[0.85] tracking-[-0.04em] text-white"
            >
              PANI
              <span className="inline-block" style={{ transform: "scaleX(-1)" }}>
                K
              </span>
              O
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: stagger(2), duration: 0.6, ease: easeOutExpo }}
              className="flex items-center justify-center gap-4 sm:gap-6 mt-2"
            >
              <span className="h-px w-12 sm:w-20 bg-paniko/60" />
              <span className="text-sm sm:text-lg tracking-[0.3em] uppercase text-white/40 font-light">
                Sandwich & Boneless
              </span>
              <span className="h-px w-12 sm:w-20 bg-paniko/60" />
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: stagger(3), duration: 0.8, ease: easeOutExpo }}
            className="max-w-lg mx-auto text-base sm:text-lg text-white/35 leading-relaxed font-light"
          >
            Sabores que no encuentras en otro lado.
            <br />
            Recetas originales. Actitud Paniko.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stagger(4), duration: 0.5, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-paniko hover:bg-paniko-light text-white font-bold px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg transition-all duration-200 ease-out flex items-center gap-3"
            >
              <MessageCircle size={18} />
              Pedir ahora
            </a>
            <a
              href="#menu"
              className="text-white/50 hover:text-white border border-white/10 hover:border-paniko/30 font-medium px-8 py-4 rounded-full text-base transition-all duration-200 ease-out"
            >
              Ver menú
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/20">
            Scroll
          </span>
          <ArrowDown size={14} className="text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  );
}
