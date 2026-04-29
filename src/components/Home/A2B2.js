import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import "../../Cefr.css";

const steps = [
  {
    title: "A2 Foundation",
    desc: "Understand common phrases and basic communication.",
  },
  {
    title: "A2 → B1",
    desc: "Start forming opinions and handle conversations.",
  },
  {
    title: "B1 Confidence",
    desc: "Speak independently and understand longer content.",
  },
  {
    title: "B2 Mastery",
    desc: "Communicate fluently in professional situations.",
  },
];

const images = [
  "/images/characters/Alex.png",
  "/images/characters/Alex.png",
  "/images/characters/Alex.png",
  "/images/characters/Alex.png",
];

export default function A2B2() {
  const ref = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
  });

  const rotate = useTransform(smooth, [0, 1], [0, 270]);

  const stepIndex = useTransform(smooth, (v) => {
    const raw = Math.floor(v * steps.length);
    const clamped = Math.max(0, Math.min(raw, steps.length - 1));
    return (clamped + 1) % steps.length;
  });

  useEffect(() => {
    const unsub = stepIndex.on("change", (v) => {
      if (typeof v === "number") {
        setCurrentStep(v);
      }
    });
    return () => unsub();
  }, [stepIndex]);

  const step = steps[currentStep];

  

  return (
    <div ref={ref} className="a2b2-wrapper">
      <div className="a2b2-sticky">

        {/* 🔥 IMAGE GRID */}
        <div className="image-grid">
          {images.map((src, i) => (
            <div
              key={i}
              className={`img-box ${currentStep === i ? "active" : ""}`}
            >
              <img src={src} alt="" />
            </div>
          ))}
        </div>

        {/* BACKGROUND GRADIENT */}
        <div className="a2b2-bg" />

        {/* ROTATING CIRCLE */}
        <motion.div className="rotator" style={{ rotate }}>
          <div className="panel" />
        </motion.div>

        {/* CONTENT */}
        <div className={`content quadrant-${currentStep}`}>

          {/* TITLE */}
          <motion.div
            key={currentStep + "-title"}
            className="title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2>{step.title}</h2>
          </motion.div>

          {/* DESCRIPTIONS */}
          <motion.div
            key={currentStep + "-desc1"}
            className="desc desc-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>{step.desc}</p>
          </motion.div>

          <motion.div
            key={currentStep + "-desc2"}
            className="desc desc-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>{step.desc}</p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}