"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Flame, Zap, Music } from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.12;

const values = [
  {
    icon: Flame,
    title: "Salsas hechas en casa",
    description: "Combinaciones fuera de lo normal. Recetas propias que no vas a encontrar en ningún otro lado.",
  },
  {
    icon: Zap,
    title: "Sandwiches con personalidad",
    description: "Boneless cargados de sabor. Inspirados en la comida callejera americana.",
  },
  {
    icon: Music,
    title: "Identidad urbana",
    description: "Energía, comfort food, calle, sabor. Cultura fast food moderna.",
  },
];

export default function Story() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="historia" ref={ref} className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.img
          src="/images/cara.jpeg"
          alt=""
          className="w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 1.2, ease: easeOutExpo }}
        />
      </div>
      <div className="absolute inset-0 bg-[#0D0B0E]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(128,3,178,0.12)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
                Sobre Paniko
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[0.9]">
                NACIMOS DEL
                <br />
                <span className="text-paniko">PÁNICO</span>
              </h2>
            </div>

            <div className="space-y-4 text-white/40 leading-relaxed max-w-lg text-sm">
              <p>
                Paniko nació de algo muy simple: el miedo a emprender.
                Todos tenemos pánico a algo. El nuestro fue empezar.
              </p>
              <p>
                Después de años guardando ideas, recetas y mezclas en un cuaderno,
                decidimos convertir esa obsesión por los sandwiches y el fast food
                americano en algo real.
              </p>
              <p>
                Un lugar inspirado en la comida callejera, las salsas propias y
                esas mezclas brutales que normalmente encuentras más en USA que
                en Colombia.
              </p>
              <p className="text-white/55 font-medium">
                No buscamos hacer comida rápida aburrida. Queremos que vengas,
                comas rico, te sientas cómodo y tengas ganas de volver.
              </p>
            </div>
          </motion.div>

          {/* Right — values */}
          <div className="space-y-4">
            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
              className="bg-paniko/10 border border-paniko/20 rounded-xl p-5 mb-6"
            >
              <p className="text-white/60 text-sm italic leading-relaxed">
                &ldquo;Inspirados por marcas urbanas, música, diseño y la cultura
                visual que nos gusta consumir, construimos un espacio pensado
                para sentirse diferente desde que entras.&rdquo;
              </p>
            </motion.div>

            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: 32 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: stagger(i + 2), ease: easeOutExpo }}
                className="group bg-[#151218]/80 backdrop-blur-sm border border-[#1E1A24] rounded-xl p-5 hover:border-paniko/20 transition-colors duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-paniko/12 rounded-lg flex items-center justify-center group-hover:bg-paniko/20 transition-colors duration-200">
                    <value.icon size={18} className="text-paniko" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base text-white tracking-tight">
                      {value.title}
                    </h3>
                    <p className="text-white/30 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Future vision */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5, ease: easeOutExpo }}
              className="border-t border-[#1E1A24] pt-4 mt-4"
            >
              <p className="text-white/25 text-xs leading-relaxed">
                Esto apenas comienza. Nuestro objetivo es seguir creciendo,
                abrir nuevas sedes y convertir Paniko en una marca que la gente
                recuerde no solo por la comida, sino por todo lo que transmite.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
