"use client";

import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { MessageCircle } from "lucide-react";
import { formatPrice, getWhatsAppLink } from "@/lib/utils";

const heroProducts = [
  {
    name: "CUBANIK",
    tagline: "8 horas de cocción. 0 arrepentimiento.",
    description: "Cerdo de cocción lenta, mozzarella, costilla ahumada, jamón, pepinillos y mostaza.",
    price: 31500,
    image: "/images/cubanik.jpeg",
  },
  {
    name: "PANIKO V-KA",
    tagline: "Salsa vodka. Actitud Paniko.",
    description: "Milanesa de pollo en salsa vodka con queso fundido y rugula.",
    price: 24900,
    image: "/images/vka.jpeg",
  },
  {
    name: "BONELESS",
    tagline: "Crujientes. Adictivos. Únicos.",
    description: "200gr de boneless bañados en salsa de tu elección con papas francesas.",
    price: 26900,
    image: "/images/boneless.jpeg",
  },
];

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.12;

/* 3D Tilt Card Component */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="destacados" ref={ref} className="relative py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="mb-14 sm:mb-20"
        >
          <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
            Los que ponen la calle a hablar
          </span>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mt-4 tracking-tight">
            HERO
            <br />
            <span className="text-white/12">PRODUCTS</span>
          </h2>
        </motion.div>

        {/* Cards with 3D tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {heroProducts.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: stagger(i),
                ease: easeOutExpo,
              }}
            >
              <TiltCard className="group relative bg-[#151218] border border-[#1E1A24] rounded-2xl overflow-hidden hover:border-paniko/25 transition-colors duration-300 cursor-pointer">
                {/* Image with 3D float */}
                <div className="relative h-64 sm:h-72 overflow-hidden" style={{ transform: "translateZ(20px)" }}>
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: [1, 1.04, 1],
                      rotateZ: [0, 0.5, 0, -0.5, 0],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0E] via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 space-y-3" style={{ transform: "translateZ(10px)" }}>
                  <div>
                    <p className="text-paniko text-[11px] font-bold tracking-[0.2em] uppercase mb-2">
                      {product.tagline}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl text-white tracking-tight">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-white/30 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-paniko font-bold text-xl">
                      {formatPrice(product.price)}
                    </span>
                    <a
                      href={getWhatsAppLink(`Hola! Quiero pedir: ${product.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-paniko/10 hover:bg-paniko text-paniko hover:text-white border border-paniko/20 hover:border-paniko font-bold px-4 py-2 rounded-full text-xs transition-all duration-200 ease-out"
                    >
                      <MessageCircle size={14} />
                      Pedir
                    </a>
                  </div>
                </div>

                {/* Highlight effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(128,3,178,0.1) 0%, transparent 50%)",
                  }}
                />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
