"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import { cn, formatPrice, getWhatsAppLink } from "@/lib/utils";
import { menuCategories, comboInfo, type MenuItem } from "@/data/menu";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;
const stagger = (i: number) => i * 0.06;

function MarqueeRow() {
  const items = [
    "CUBANIK", "V-KA", "MEATBALL", "PARRIK", "ROASTEEK",
    "MEATBALL FRIES", "V-KA FRIES", "BONELESS", "TORONIKA", "MARACUYANIK",
  ];
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden py-6 border-y border-[#1E1A24]">
      {/* Emil: linear for constant motion */}
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: [0, -33.33 + "%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-display text-4xl sm:text-6xl lg:text-7xl text-white/[0.015] tracking-tight select-none"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: stagger(index), ease: easeOutExpo }}
      className="group relative bg-[#151218] border border-[#1E1A24] rounded-xl p-5 hover:bg-[#1A1620] hover:border-paniko/20 transition-all duration-200 ease-out"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 space-y-2">
          <h4 className="font-display text-base sm:text-lg text-white tracking-tight">
            {item.name}
          </h4>
          <p className="text-white/30 text-sm leading-relaxed">
            {item.description}
          </p>
          {item.options && (
            <div className="flex flex-wrap gap-1.5">
              {item.options.slice(0, 3).map((opt) => (
                <span
                  key={opt}
                  className="text-[10px] bg-white/[0.03] border border-[#1E1A24] text-white/30 px-2 py-0.5 rounded-full"
                >
                  {opt}
                </span>
              ))}
              {item.options.length > 3 && (
                <span className="text-[10px] text-paniko">
                  +{item.options.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-3">
          <span className="text-paniko font-bold text-lg whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
          <a
            href={getWhatsAppLink(`Hola! Quiero pedir: ${item.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-paniko/10 hover:bg-paniko text-paniko hover:text-white border border-paniko/20 hover:border-paniko text-[11px] font-bold px-3 py-1.5 rounded-full transition-all duration-200 ease-out"
          >
            <Plus size={11} />
            Pedir
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("sandwiches");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const currentCategory = menuCategories.find((c) => c.id === activeCategory);

  return (
    <section id="menu" ref={ref} className="relative">
      <MarqueeRow />

      <div className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="mb-10"
          >
            <span className="text-paniko text-xs font-bold tracking-[0.3em] uppercase">
              Nuestro menú
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mt-4 tracking-tight">
              EL SABOR
              <br />
              <span className="text-white/12">HABLA</span>
            </h2>
          </motion.div>

          {/* Combo */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15, ease: easeOutExpo }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-paniko/8 border border-paniko/15 rounded-xl p-5 mb-8"
          >
            <div>
              <h3 className="font-display text-lg text-white">
                {comboInfo.name}
              </h3>
              <p className="text-white/30 text-sm mt-1">
                {comboInfo.includes.join(" + ")} — {comboInfo.appliesTo}
              </p>
            </div>
            <span className="text-paniko font-bold text-xl">
              +{formatPrice(comboInfo.price)}
            </span>
          </motion.div>

          {/* Tabs */}
          <div className="mb-8 overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 pb-2 min-w-max">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ease-out whitespace-nowrap",
                    activeCategory === cat.id
                      ? "bg-paniko text-white"
                      : "bg-[#151218] border border-[#1E1A24] text-white/35 hover:text-white hover:border-white/15"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Items */}
          <AnimatePresence mode="wait">
            {currentCategory && (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-3"
              >
                {currentCategory.items.map((item, i) => (
                  <MenuItemCard key={item.name} item={item} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-center mt-12"
          >
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-paniko hover:bg-paniko-light text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 ease-out"
            >
              <MessageCircle size={18} />
              Hacer mi pedido
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
