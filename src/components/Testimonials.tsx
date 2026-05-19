"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.08;

const testimonials = [
  {
    name: "Laura Ovalle",
    text: "Super deli, comimos bites de jalapeños de otro mundo, una entrada deliciosa. Los sándwiches super recomendados.",
    rating: 5,
    time: "Hace 3 días",
  },
  {
    name: "Victor Duarte",
    text: "Cumplió mis expectativas, muy rico, rápido y buena música.",
    rating: 5,
    time: "Hace 1 semana",
  },
  {
    name: "Li- Hall Selecktah",
    text: "Qué ricos sandwiches!!",
    rating: 5,
    time: "Hace 2 semanas",
  },
  {
    name: "Nathalia Lara",
    text: "La comida deliciosa, el lugar súper agradable, y la atención excelente!!",
    rating: 5,
    time: "Hace 4 semanas",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="mb-14"
        >
          <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
            La calle habla
          </span>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mt-4 tracking-tight">
            TESTIMONIOS
          </h2>
          <p className="text-white/25 text-sm mt-3">
            Reseñas reales de Google
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: stagger(i), ease: easeOutExpo }}
              className="bg-[#151218] border border-[#1E1A24] rounded-xl p-5 space-y-4 hover:border-paniko/15 transition-colors duration-200"
            >
              {/* Quote icon */}
              <div className="flex items-center justify-between">
                <Quote size={16} className="text-paniko/30" />
                <span className="text-white/15 text-[10px]">{t.time}</span>
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, si) => (
                  <Star key={si} size={11} className="text-paniko fill-paniko" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/35 text-sm leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Name */}
              <div className="flex items-center gap-2 pt-1">
                <div className="w-6 h-6 bg-paniko/20 rounded-full flex items-center justify-center">
                  <span className="text-[10px] text-paniko font-bold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <p className="text-white/50 font-medium text-xs">{t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex justify-center mt-8"
        >
          <a
            href="https://g.page/r/CXnFyLKvm1qgEAE/review"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/20 hover:text-white/40 text-xs transition-colors duration-200"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Ver más reseñas en Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
