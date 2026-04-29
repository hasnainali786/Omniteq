import React from "react";
import {
  motion,
  useMotionValue,
  useSpring
} from "framer-motion";
import WindWave from "./WindWave";

const cards = [
  {
    title: "🎭 Style Your Identity",
    img: "/images/treasure_4.png",
    points: [
      "Unlock exclusive skins",
      "Customize your character",
      "Stand out in gameplay",
      "Show your personality",
      "Upgrade visual style"
    ],
  },
  {
    title: "💎 Fuel Your Journey",
    img: "/images/treasure_3.png",
    points: [
      "Boost your energy",
      "Stay active longer",
      "Recover strength fast",
      "Buy useful items",
      "Improve performance"
    ],
  },
  {
    title: "🔓 Unlock the Hidden World",
    img: "/images/treasure_5.png",
    points: [
      "Access secret levels",
      "Discover rare rewards",
      "Unlock hidden features",
      "Explore new areas",
      "Get exclusive content"
    ],
  },
];

export default function DiamondCurrency() {
  return (
    <section className="wind-bg2pointO">
      <WindWave />
      <div className='circle-white' style={{left:'-4%',top:'-6%'}} />
      <div className='circle-white' style={{right:'-4%',bottom:'-8%'}} />

      <h2 className="Diamond-Intro-Heading">Diamond Currency</h2>
      <p className="marketplace-Intro-desc">
      Earn diamonds and spend them on food, skins, and secret rewards.
        Use your premium currency to unlock power, style, and exclusive adventures.
        Earn diamonds and spend them on food, skins, and secret rewards.
        Use your premium currency to unlock power, style, and exclusive adventures
      </p>

      <div className="cards-row">
        {cards.map((card, i) => (
          <WindCard key={i} card={card} index={i} />
        ))}
      </div>
    </section>
  );
}

function WindCard({ card, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(y, { stiffness: 150, damping: 16 });
  const rotateY = useSpring(x, { stiffness: 150, damping: 16 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    glowX.set(px * 100);
    glowY.set(py * 100);

    x.set((px - 0.5) * 18);
    y.set(-(py - 0.5) * 18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      className="card-wrap"
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ amount: 0.4 }}
      transition={{
        delay: index * 0.2,
        type: "spring",
        stiffness: 100,
        damping: 18,
      }}
    >
      
      <motion.div
        className="currency-front2pointO"
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          scale: index === 1 ? 1.08 : 1,
          zIndex: index === 1 ? 2 : 1,
        }}
        whileHover={{
          scale: index === 1 ? 1.12 : 1.06,
          y: -10
        }}
      >
        {/* 🧠 IMAGE (FIXED POSITION) */}
        <motion.img
          src={card.img}
          style={{
            width: "75%",
            position: "absolute",
            top: "-80px",
            left: "50%",
            transform: "translateX(-50%) translateZ(40px)",
            pointerEvents: "none",
          }}
        />

        {/* 🔥 MOUSE LIGHT */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "20px",
            background: `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, rgba(0,255,200,0.2), transparent 60%)`,
            pointerEvents: "none",
          }}
        />

        {/* ✨ SOFT BASE GLOW */}
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "120px",
            height: "120px",
            background:
              "radial-gradient(circle, rgba(0,255,200,0.25), transparent 70%)",
            filter: "blur(25px)",
            pointerEvents: "none",
          }}
        />

        {/* 💎 CONTENT */}
        <motion.h3
          className="diamond-card-head2PointO"
          style={{
            transform: "translateZ(30px)",
            marginTop: "80px",
          }}
        >
          {card.title}
        </motion.h3>

        {/* <motion.p
          className="diamond-card-desc2PointO"
          style={{
            transform: "translateZ(20px)",
          }}
        >
          {card.description}
        </motion.p> */}
        <motion.ul
  style={{
    transform: "translateZ(20px)",
    marginTop: "10px",
    paddingLeft: "18px",
    textAlign: "left"
  }}
>
  {card.points.map((point, i) => (
    // <li
    //   key={i}
    //   style={{
    //     fontSize: "14px",
    //     marginBottom: "6px",
    //     opacity: 0.9,
    //     listStyleType: "disc"
    //   }}
    // >
    //   {point}
    // </li>
    <li
  key={i}
  style={{
    fontSize: "14px",
    marginBottom: "6px",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  }}
>
  <span style={{ color: "#00ffe0" }}>◆</span>
  {point}
</li>
  ))}
</motion.ul>
      </motion.div>
    </motion.div>
  );
}


// function WindCard({ card, index }) {
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);

//   const glowX = useMotionValue(50);
//   const glowY = useMotionValue(50);

//   const rotateX = useSpring(y, { stiffness: 120, damping: 18 });
//   const rotateY = useSpring(x, { stiffness: 120, damping: 18 });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();

//     const px = (e.clientX - rect.left) / rect.width;
//     const py = (e.clientY - rect.top) / rect.height;

//     glowX.set(px * 100);
//     glowY.set(py * 100);

//     x.set((px - 0.5) * 35);
//     y.set(-(py - 0.5) * 35);
//   };

//   const reset = () => {
//     x.set(0);
//     y.set(0);
//     glowX.set(50);
//     glowY.set(50);
//   };

//   return (
//     <motion.div
//       className="card-wrap"
//       initial={{ opacity: 0, y: 60, scale: 0.96 }}
//       whileInView={{ opacity: 1, y: 0, scale: 1 }}
//       viewport={{ amount: 0.4 }}
//       transition={{
//         delay: index * 0.2,
//         type: "spring",
//         stiffness: 100,
//         damping: 18,
//       }}
//     >
//       <motion.div
//         className="currency-front2pointO"
//         onMouseMove={handleMouseMove}
//         onMouseLeave={reset}
//         style={{
//           rotateX,
//           rotateY,
//           transformStyle: "preserve-3d",
//           scale: index === 1 ? 1.08 : 1,
//           zIndex: index === 1 ? 2 : 1,
//         }}
//         whileHover={{
//           scale: index === 1 ? 1.12 : 1.06,
//         }}
//       >
//         <img  src={card.img} style={{width:'70%', height:'auto',position:'absolute',top:-100, zIndex:2, right:-50}}/>
//         {/* 🔥 Mouse light */}
//         <motion.div
//           style={{
//             position: "absolute",
//             inset: 0,
//             borderRadius: "20px",
//             background: `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, rgba(0,255,200,0.2), transparent 60%)`,
//             pointerEvents: "none",
//           }}
//         />

//         {/* 💎 Content */}
//         <motion.h3
//           className="diamond-card-head2PointO"
//           style={{ transform: "translateZ(30px)" }}
//         >
//           {card.title}
//         </motion.h3>

//         <motion.p
//           className="diamond-card-desc2PointO"
//           style={{ transform: "translateZ(20px)" }}
//         >
//           {card.description}
//         </motion.p>
//       </motion.div>
//     </motion.div>
//   );
// }