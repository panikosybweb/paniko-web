"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, ExternalLink } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function OrderCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src="/images/domicilio.jpeg"
          alt=""
          className="w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 1.5, ease: easeOutExpo }}
        />
      </div>
      <div className="absolute inset-0 bg-[#0D0B0E]/82" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(128,3,178,0.15)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="space-y-8"
        >
          <div className="space-y-5">
            <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
              ¿Qué esperas?
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-[0.85]">
              PIDE
              <br />
              <span className="text-paniko">AHORA</span>
            </h2>
            <p className="text-white/30 text-base max-w-lg mx-auto font-light">
              Escríbenos por WhatsApp y te armamos tu pedido.
              Rápido, directo, sin vueltas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-paniko hover:bg-paniko-light text-white font-bold px-10 py-4 rounded-full text-base transition-all duration-200 ease-out flex items-center gap-3"
            >
              <MessageCircle size={18} />
              Pedir por WhatsApp
            </a>
            <a
              href="https://www.rappi.com.co"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/35 hover:text-white border border-white/8 hover:border-white/15 font-medium px-7 py-4 rounded-full transition-all duration-200 ease-out"
            >
              <ExternalLink size={16} />
              Rappi
            </a>
          </div>

          <div className="pt-2 text-white/15 text-xs space-y-0.5">
            <p>Mar a Jue: 2PM - 9PM · Vie y Sáb: 2PM - 10:30PM</p>
            <p>Festivos: 2PM - 8PM · Lunes: Cerrado</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
