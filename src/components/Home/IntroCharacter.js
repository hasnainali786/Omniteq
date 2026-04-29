import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence
} from "framer-motion";
import Lottie from "lottie-react";
import glowAnim from "../../lottie/glow.json";
import SpecialAnimations from "./SpecialAnimations";
import WaveGlow from "./WaveGlow";

// const cards = [
//   { title: "James", image: "images/characters/james2.png", background:"#fc9a9a", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain." },
//   { title: "Alex", image: "images/characters/Alex1.png", background:"#f7d257", video:"video/alex.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
//   { title: "Henry", image: "images/characters/Henry1.png" , background:"#97adf6", video:"video/henry.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain." },
//   { title: "Nova", image: "images/characters/nova.png", background:"#99ffbd", video:"video/nova.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
//   { title: "Lilly", image: "images/characters/lilly.png", background:"#97adf6", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
//   { title: "Milli", image: "images/characters/milli.png", background:"#97adf6", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
// ];

// // gradient pairs (top → bottom)
// const bgGradients = [
//   ["#a9bdfc", "#dbe2f9"],
//   ["#fcc0c0", "#fcebeb"],
//   ["#ffe89e", "#fff3cc"],
//   ["#a9bdfc", "#dbe2f9"],
//   ["#dcfce7", "#bbf7d0"],
//   ["#ede9fe", "#ddd6fe"],
// ];

const cards = [
  { title: "James", image: "images/characters/james2.png", background:"#14B8A6", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain." },
  { title: "Alex", image: "images/characters/Alex1.png", background:"#8B5CF6", video:"video/alex.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
  { title: "Henry", image: "images/characters/Henry1.png" , background:"#FF8A00", video:"video/henry.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain." },
  { title: "Nova", image: "images/characters/nova.png", background:"#1D4ED8", video:"video/nova.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
  { title: "Lilly", image: "images/characters/lilly.png", background:"#fcbd28", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
  { title: "Milli", image: "images/characters/milli.png", background:"#008080", video:"video/james.mp4", description:"Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain."  },
];

// gradient pairs (top → bottom)
const bgGradients = [
  ["#97adf6", "#97adf6"],
  ["#ff9d9d", "#ff9d9d"],
  ["#a7c708", "#a7c708"],
  ["#97adf6", "#6b8cfa"],
  ["#99ffbd", "#5afa92"],
  ["#a458f5", "#ca9afc"],
  ["#fa8c05", "#fab039"],
];

const circleColors = ['#97adf6', '#fff', '#ff9d9d'];


const Card = ({ i, total, scrollYProgress, card,background }) => {
  const start = i / total;
  const end = (i + 1) / total;

  const rotateRaw = useTransform(scrollYProgress, [start, end], [20, 0]);
  const scaleRaw = useTransform(scrollYProgress, [start, end], [0.85, 1]);
  const yRaw = useTransform(scrollYProgress, [start, end], [100, 0]);
  const opacityRaw = useTransform(
    scrollYProgress,
    [start, start + 0.1, end],
    [0, 1, 1]
  );

  // smooth animation
  const rotate = useSpring(rotateRaw, { stiffness: 100, damping: 20 });
  const scale = useSpring(scaleRaw, { stiffness: 100, damping: 20 });
  const y = useSpring(yRaw, { stiffness: 100, damping: 20 });
  const opacity = useSpring(opacityRaw, { stiffness: 100, damping: 20 });

  return (
    
    <motion.div
      style={{
        position: "absolute",
        width: "75vw",
        height: "65vh",
        borderRadius: "30px",
        background: card.background,
        // border: '2px solid #e9fa9b',
        boxShadow: "0 0 10px #e9fa9b, 0 0 20px #e9fa9b, 0 0 40px #e9fa9b",
        borderRadius: '20px',
        rotate,
        scale,
        y,
        opacity,
        display: "flex",
        overflow:'hidden',
        // alignItems: "center",
        // justifyContent: "center",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
      }}
    >
       {/* <div className="rich-glow glow-1" /> */}
        <div className="rich-glow glow-2" />
        <div className="rich-glow glow-3" />
      <div className='circle-white' style={{left:'-4%',top:'-6%'}} />
      <div className='circle-white' style={{right:'-4%',bottom:'-8%'}} />
      
      <div style={{display:'flex', flexDirection:'row', width:'100%'}}>
        <div className="intro-con">
            <img
            src={card.image}
            alt={card.title}
            className="introImg"
            />
            <p
            className="title-Intro"
            >
            {card.title}
            </p>
            <p className="text-Intro">
            {card.description}
            </p>
        </div>
        <p className="introNameSubHeading">Young Explorers</p>
        <div className="video-container">
            <video src={card.video}
                autoPlay
                muted
                loop
                playsInline
                className="video-intro"
            />
        </div>
        
      </div>
    </motion.div>
  );
};

export default function IntroCharacter() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // map scroll → gradient colors
  // const points = cards.map((_, i) => i / cards.length);
  const points = cards.map((_, i) => (i + 0.2) / cards.length);
  points.push(1);

  const color1 = useTransform(
    scrollYProgress,
    points,
    bgGradients.map((g) => g[0])
  );

  const color2 = useTransform(
    scrollYProgress,
    points,
    bgGradients.map((g) => g[1])
  );

  return (
    <>
        
      <motion.section
        ref={ref}
        style={{
          height: `${cards.length * 100}vh`,
          position: "relative",
          zIndex:-3,
        }}
      >
        <div className="wave-fixed">
          <WaveGlow />
        </div>
        {/* 🔥 Animated Background */}
        <motion.div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
            background: useTransform(
              [color1, color2],
              ([c1, c2]) =>
                `linear-gradient(180deg, ${c1}, ${c2})`
            ),
          }}
        />


        <p
            className="character-Intro-Heading"
            >
            Our Heros
            </p>
            <p className="character-Intro-desc">
            Hi! I am James, and I love exploring new worlds. I started learning English to make new friends everywhere I go. Every game I play teaches me a new word or phrase, and I am getting better every day.I enjoy reading fun stories in English and trying to say new words out loud. Sometimes I make mistakes, but that’s okay—because each mistake helps me learn faster. I also love singing along to English songs, watching cartoons, and solving puzzles that challenge my brain.
            </p>

        {/* Cards Container */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {cards.map((card, i) => (
            <Card
              key={i}
              i={i}
              total={cards.length}
              scrollYProgress={scrollYProgress}
              card={card}
             
            />
          ))}
        </div>
      </motion.section>
   
    </>
  );
}