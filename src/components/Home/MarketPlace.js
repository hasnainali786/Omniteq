import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  AnimatePresence
} from "framer-motion";
import "../../marketplace.css";
import WindWave from "./WindWave";
import { AnimatedText } from "./TextAnimator";



const images = [
  "/images/food1.png",
  "/images/food5.png",
  "/images/food3.png",
  "/images/food7.png"
];

const logoData = [
  ["/images/logo1.jpeg", "/images/logo2.png", "/images/logo3.jpg", "/images/logo4.webp", "/images/logo6.webp"],
  ["/images/logo5.jpeg", "/images/logo7.png", "/images/logo8.jpeg", "/images/logo9.png", "/images/logo10.jpeg"],
  ["/images/logo3.jpg", "/images/logo1.jpeg", "/images/logo6.webp", "/images/logo5.jpeg", "/images/logo9.png"],
  ["/images/logo10.jpeg", "/images/logo7.png", "/images/logo4.webp", "/images/logo2.png", "/images/logo3.jpg"]
];

const cardData = [
  {
    title: "Grilled Chicken",
    desc: "A vibrant Vietnamese rice bowl featuring smoky grilled chicken infused with lemongrass and spices, served alongside fresh herbs, crisp pickled vegetables, and a tangy dipping sauce. A perfect balance of freshness, protein, and bold flavor."
  },
  {
    title: "Phở",
    desc: "A traditional Vietnamese noodle soup made with slow-simmered aromatic broth, tender slices of beef, and silky rice noodles. Served with fresh herbs, lime, and chili, Phở delivers a deeply comforting and layered flavor experience."
  },
  {
    title: "Vegan Phở",
    desc: "A wholesome plant-based Vietnamese combo featuring a nourishing bowl of vegan Phở with tofu, mushrooms, and fresh greens, paired with delicate rice paper spring rolls filled with crisp vegetables and herbs, served with a rich peanut dipping sauce."
  },
  {
    title: "Bún Thịt",
    desc: "A classic Vietnamese vermicelli dish topped with caramelized grilled pork, crunchy peanuts, fresh vegetables, and aromatic herbs. Finished with a light fish sauce dressing, it offers a perfect harmony of sweet, savory, and refreshing flavors."
  }
];

export default function MarketplaceIntro() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25
  });

  // ================= TEXT SPLIT =================
  // const marketX = useTransform(smooth, [0.03, 0.13,0.15], [0, -400, -1200]);
  // const placeX = useTransform(smooth, [0.03, 0.13, 0.15], [0, 320, 1200]);


  const [vw, setVw] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  const marketX = useTransform(
    smooth,
    [0.03, 0.13, 0.15],
    [0, -vw * 0.3, -vw * 1]
  );
  
  const placeX = useTransform(
    smooth,
    [0.03, 0.13, 0.15],
    [0, vw * 0.25, vw * 1]
  );

  // ================= IMAGE SEQUENCE =================
  const img1Opacity = useTransform(smooth, [0.03, 0.07], [0, 1]);
  const img2Opacity = useTransform(smooth, [0.05, 0.09], [0, 1]);
  const img3Opacity = useTransform(smooth, [0.07, 0.11], [0, 1]);
  const img4Opacity = useTransform(smooth, [0.09, 0.13], [0, 1]);

  const img1Scale = useTransform(smooth, [0.03, 0.07], [0.6, 1]);
  const img2Scale = useTransform(smooth, [0.05, 0.09], [0.6, 1]);
  const img3Scale = useTransform(smooth, [0.07, 0.11], [0.6, 1]);
  const img4Scale = useTransform(smooth, [0.09, 0.13], [0.6, 1]);

  const opacity = [img1Opacity, img2Opacity, img3Opacity, img4Opacity];
  const scale = [img1Scale, img2Scale, img3Scale, img4Scale];

  const stackProgress = useTransform(smooth, [0.14, 1], [0, 1]);
  const xStack = [
    useTransform(stackProgress, [0, 0.14,0.3,0.4], [0, 180,-500,225]),
    useTransform(stackProgress, [0, 0.14,0.5,0.6,0.75], [0, 8,8,-600,52]),
    useTransform(stackProgress, [0, 0.14,0.75,0.85,1], [0, -165, -165,-720,-125]),
    useTransform(stackProgress, [0, 0.14], [0, -340])
  ];

  const zStack = [
    useTransform(stackProgress, [0, 0.14,0.3,0.5,0.75,0.95,1], [0, 0,0,-3,-2,-2,-1]),
    useTransform(stackProgress, [0, 0.14,0.5,0.65,0.95,1], [-1, -1,0,-3,-3,-2]),
    useTransform(stackProgress, [0, 0.14,0.5,0.65,0.67,0.85,0.85], [-2, -2,-2,-1,0,0,-3]),
    useTransform(stackProgress, [0, 0.14,0.5,0.65,0.69,0.9,1], [-3, -3,-3,-3,-2,-2,0])
  ];
  const yStack = [
    useTransform(stackProgress, [0, 0.14], [0, 100]),
    useTransform(stackProgress, [0, 0.14], [0, 100]),
    useTransform(stackProgress, [0, 0.14], [0, 100]),
    useTransform(stackProgress, [0, 0.14], [0, 100])
  ];
  const scaleStack = [
    useTransform(stackProgress, [0, 0.14], [1, 3]),
    useTransform(stackProgress, [0, 0.14], [1, 3]),
    useTransform(stackProgress, [0, 0.14], [1, 3]), // MAIN BIG
    useTransform(stackProgress, [0, 0.14], [1, 3])
  ];

const s0 = useTransform([img1Scale, scaleStack[0]], ([a,b]) => a*b);
const s1 = useTransform([img2Scale, scaleStack[1]], ([a,b]) => a*b);
const s2 = useTransform([img3Scale, scaleStack[2]], ([a,b]) => a*b);
const s3 = useTransform([img4Scale, scaleStack[3]], ([a,b]) => a*b);

const finalScale = [s0, s1, s2, s3];

  useEffect(() => {
    return smooth.on("change", (v) => {
      console.log(v);
      if (v > 0.7) {
        console.log("ALL IMAGES READY 🔥");
      }
    });
  }, [smooth]);


const sideTextOpacity = useTransform(smooth, [0.22, 0.24], [0, 1]);

const sideTextY = useTransform(smooth, [0.22, 0.24], [40, 0]);

const activeIndex = useTransform(
  stackProgress,
  [0, 0.45, 0.75, 1],
  [0, 1, 2, 3]
);
const [active, setActive] = React.useState(0);

useMotionValueEvent(activeIndex, "change", (v) => {
  const index = Math.max(0, Math.min(3, Math.floor(v + 0.2)));
  setActive((prev) => (prev !== index ? index : prev));
});




const deckProgress = useTransform(smooth, [0.9, 1], [0, 3]);
const o0 = useTransform(deckProgress, (v) => v - 0);
const o1 = useTransform(deckProgress, (v) => v - 1);
const o2 = useTransform(deckProgress, (v) => v - 2);
const o3 = useTransform(deckProgress, (v) => v - 3);
const y0 = useTransform([yStack[0], o0], ([base, o]) => {
  if (o >= 0 && o < 1) return base - 140 * (1 - o);
  if (o >= 1) return base + 80;
  return base;
});

const y1 = useTransform([yStack[1], o1], ([base, o]) => {
  if (o >= 0 && o < 1) return base - 140 * (1 - o);
  if (o >= 1) return base + 80;
  return base;
});

const y2 = useTransform([yStack[2], o2], ([base, o]) => {
  if (o >= 0 && o < 1) return base - 140 * (1 - o);
  if (o >= 1) return base + 80;
  return base;
});

const y3 = useTransform([yStack[3], o3], ([base, o]) => {
  if (o >= 0 && o < 1) return base - 140 * (1 - o);
  if (o >= 1) return base + 80;
  return base;
});

const finalY = [y0, y1, y2, y3];
const fs0 = useTransform(o0, (o) => (o >= 0 && o < 1 ? 1.15 : 1));
const fs1 = useTransform(o1, (o) => (o >= 0 && o < 1 ? 1.15 : 1));
const fs2 = useTransform(o2, (o) => (o >= 0 && o < 1 ? 1.15 : 1));
const fs3 = useTransform(o3, (o) => (o >= 0 && o < 1 ? 1.15 : 1));

const focusScale = [fs0, fs1, fs2, fs3];

const m0 = useTransform([finalScale[0], focusScale[0]], ([a,b]) => a*b);
const m1 = useTransform([finalScale[1], focusScale[1]], ([a,b]) => a*b);
const m2 = useTransform([finalScale[2], focusScale[2]], ([a,b]) => a*b);
const m3 = useTransform([finalScale[3], focusScale[3]], ([a,b]) => a*b);

const mergedScale = [m0, m1, m2, m3];

const z0 = useTransform(o0, (o) => (o >= 0 && o < 1 ? 50 : 10));
const z1 = useTransform(o1, (o) => (o >= 0 && o < 1 ? 50 : 10));
const z2 = useTransform(o2, (o) => (o >= 0 && o < 1 ? 50 : 10));
const z3 = useTransform(o3, (o) => (o >= 0 && o < 1 ? 50 : 10));

const zIndex = [z0, z1, z2, z3];






  return (
    <section ref={ref} className="intro-section">
       
      
      <div className="sticky-box">
      <div className='circle-white' style={{left:'-4%',top:'-6%'}} />
      <div className='circle-white' style={{right:'-4%',bottom:'-8%'}} />
      <WindWave />
        {/* TEXT */}
        <div className="text-wrap">
          <motion.div className="market" style={{ x: marketX }}>
            Market
          </motion.div>

          <motion.div className="place" style={{ x: placeX }}>
            Place
          </motion.div>
        </div>
        <motion.div
          className="left-side-text"
          style={{
            opacity: sideTextOpacity,
            y: sideTextY
          }}
        >
          {/* <AnimatePresence mode="wait">
            <motion.h2
              key={active}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              {cardData[active].title}
            </motion.h2>
          </AnimatePresence> */}
          <AnimatePresence mode="wait">
            <AnimatedText
              key={active}
              text={cardData[active].title}
              className="title-text"
            />
          </AnimatePresence>
        </motion.div>
        {/* IMAGES */}
        <div className="image-row" style={{display:'flex',gap:'25px'}} >
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="img-card"
              style={{
                opacity: opacity[i],
                scale: finalScale[i],
              
                x: xStack[i],
                y: yStack[i],
              
                zIndex: zStack[i],
              }}
            >
              <img src={img} alt="" />
            </motion.div>
          ))}
        </div>
        <motion.div
          className="right-side-text"
          style={{
            opacity: sideTextOpacity,
            y: sideTextY
          }}
        >
         {/* <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.45,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              {cardData[active].desc}
            </motion.p>
          </AnimatePresence> */}

          <AnimatePresence mode="wait">
            <AnimatedText
              key={active}
              text={cardData[active].desc}
              className="desc-text"
            />
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="logo-row"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.06
                  }
                }
              }}
            >
              {logoData[active].map((logo, i) => (
                <motion.img
                  key={i}
                  src={logo}
                  alt=""
                  className="logo-item"
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 20,
                      filter: "blur(6px)"
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)"
                    },
                    exit: {
                      opacity: 0,
                      y: -10,
                      filter: "blur(4px)"
                    }
                  }}
                  transition={{
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}