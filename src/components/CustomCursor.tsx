"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const down = () => setClicking(true);
    const up = () => setClicking(false);

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup", up);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mousedown", down);
      document.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
        @media (max-width: 768px) {
          * {
            cursor: auto !important;
          }
        }
      `}</style>

      {/* Custom cursor - only on desktop */}
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
            animate={{
              x: position.x - 20,
              y: position.y - 20,
              scale: clicking ? 0.8 : 1,
            }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
              mass: 0.5,
            }}
          >
            <img
              src="/images/cara2.jpeg"
              alt=""
              className="w-10 h-10 rounded-full object-cover border-2 border-paniko/50"
              style={{
                filter: "drop-shadow(0 0 8px rgba(128,3,178,0.4))",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
