import React from "react";
import { motion } from "framer-motion";

const WaveShape = ({ color, opacity, top, rotate }) => (
  <div style={{
    position: "fixed",
    top: top,
    left: "-5%",
    width: "110%",
    zIndex: -2,
    rotate: rotate,
    pointerEvents: "none",
  }}>
    <svg viewBox="0 0 1440 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 200C200 100 400 300 720 200C1040 100 1240 300 1440 200V400H0V200Z"
        fill={color}
        fillOpacity={opacity}
      />
    </svg>
  </div>
);

const SVGGlowOrb = ({ color, size, top, left }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    style={{
      position: "fixed",
      top: top,
      left: left,
      zIndex: -3,
      pointerEvents: "none",
    }}
  >
    <defs>
      <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="25" />
      </filter>
    </defs>
    <circle cx="100" cy="100" r="60" fill={color} opacity="0.4" filter="url(#softGlow)" />
  </svg>
);

export default function SpecialAnimations() {
  return (
    <>
      {/* 1. Ambient Light Layers (SVGs with Filters) */}
      <SVGGlowOrb color="#4f46e5" size="600" top="-10%" left="-10%" />
      <SVGGlowOrb color="#0ea5e9" size="500" top="50%" left="60%" />
      <SVGGlowOrb color="#7dd3fc" size="300" top="20%" left="30%" />

      {/* 2. Liquid S-Curves (SVG Paths) */}
      {/* Bottom Wave */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [-10, 10, -10] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        <WaveShape color="white" opacity="0.06" top="60%" rotate="0deg" />
      </motion.div>

      {/* Top Flipped Wave */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <WaveShape color="#38bdf8" opacity="0.08" top="-5%" rotate="180deg" />
      </motion.div>

      {/* 3. The Reflection Sweep (Glass Shine) */}
      <motion.div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
          background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
    </>
  );
}