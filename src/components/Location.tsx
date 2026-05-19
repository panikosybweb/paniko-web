"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.1;

export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ubicacion" ref={ref} className="relative py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="mb-14"
        >
          <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
            Encuéntranos
          </span>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mt-4 tracking-tight">
            UBICACIÓN
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="bg-[#151218] border border-[#1E1A24] rounded-2xl overflow-hidden h-80 lg:h-auto min-h-[320px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.5!2d-74.15!3d4.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzknMDAuMCJOIDc0wrAwOScwMC4wIlc!5e0!3m2!1ses!2sco!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.85) hue-rotate(180deg) brightness(0.85)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Paniko"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
            className="space-y-4"
          >
            {[
              { icon: MapPin, title: "Dirección", content: "Transversal 78D #10A-18\nVilla Alsacia, Castilla, Kennedy\nBogotá, Colombia" },
              { icon: Clock, title: "Horarios", content: "Lunes: Cerrado\nMar a Jue: 2:00 PM - 9:00 PM\nVie y Sáb: 2:00 PM - 10:30 PM\nFestivos: 2:00 PM - 8:00 PM" },
              { icon: Phone, title: "Contacto", content: "WhatsApp: 320 963 9322\nInstagram: @panikofood\nTikTok: @panikosyb" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: stagger(i + 2), ease: easeOutExpo }}
                className="bg-[#151218] border border-[#1E1A24] rounded-xl p-5 flex items-start gap-4 hover:border-paniko/15 transition-colors duration-200"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-paniko/12 rounded-lg flex items-center justify-center">
                  <item.icon size={16} className="text-paniko" />
                </div>
                <div>
                  <h3 className="text-white font-display text-sm tracking-tight mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-white/30 text-sm leading-relaxed whitespace-pre-line">
                    {item.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
