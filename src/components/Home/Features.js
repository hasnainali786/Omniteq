import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { 
  HiAcademicCap, 
  HiCommandLine, 
  HiUsers, 
  HiShoppingBag, 
  HiPuzzlePiece, 
  HiTrophy
} from "react-icons/hi2";

const cardsData = [
{
  icon: HiAcademicCap,
  title: "English for Vietnamese Students",
  color:'#fc3550',
  bullets: [
    "Curriculum specifically designed for effective language acquisition for Vietnamese students",
    "Features a comprehensive program with 120 lessons and 5 distinct levels",
    "Focuses on building vocabulary and grammar through immersive contexts",
    "Provides structured learning paths to ensure steady progress",
  ],
},
{
  icon: HiCommandLine,
  title: "Emotional Educational PC Game",
  color:'#F9932F',
  bullets: [
    "Combines emotional engagement with educational goals in a PC game format",
    "Interactive 3D environments that encourage active participation",
    "Encourages students to 'Compete, Collaborate & Conquer' through learning",
    "High-quality visual interface designed to keep students motivated",
  ],
},
{
  icon: HiUsers,
  title: "6 Diverse Playable Characters",
  color:'#14B8A6',
  bullets: [
    "Players can choose from 6 different characters to represent them in the world",
    "Features unique heroes like James, who is ready for exploration",
    "Includes vibrant characters such as Alex with a distinctive style",
    "Play as Henry, another hero designed for the learning journey",
  ],
},
{
  icon: HiShoppingBag,
  title: "Marketplace & Purchase System",
  color:'#8B5CF6',
  bullets: [
    "Integrated marketplace for purchasing in-game assets and items",
    "Rewards-based system that allows players to utilize their learning achievements",
    "Secure purchase system for managing character upgrades and accessories",
    "Enhances engagement through a functional virtual economy",
  ],
},
{
  icon: HiPuzzlePiece,
  title: "Multiple Learning Games",
  color:'#FF4D9D',
  bullets: [
    "Offers a variety of interactive games that make English practice fun",
    "Challenges students with puzzles that test comprehension and reflexes",
    "Supports collaborative play styles to help students learn together",
    "Diversified game mechanics to cover various aspects of language learning",
  ],
},
{
  icon: HiTrophy,
  title: "Unlock Learning Achievements",
  color:'#FFD166',
  bullets: [
    "Track your educational milestones as you progress through levels",
    "Earn badges and rewards for completing difficult lessons",
    "Visualize your journey from a beginner to an advanced English speaker",
    "Competitiveness driven by global learning leaderboards",
  ],
},
];

const Features = () => {
const sectionRef = useRef(null);
const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

return (
<div className="features-container">
<div
ref={sectionRef}
className="aboutSection"
style={{
minHeight: "100vh",
display: "flex",
flexDirection: "column",
justifyContent: "center",
alignItems: "center",
width:'90%',
marginLeft:'5%'
}}
>

<p className="character-Intro-Heading">
Features
</p>
<p className="feature-Intro-subHeading">A powerful and engaging feature designed to enhance your experience with speed, clarity, and excitement. It helps you discover valuable items, unlock rewards, and interact with the system in a smooth and intuitive way. With vibrant visuals, responsive interactions, and smart organization, everything feels fast and enjoyable. Whether you’re collecting, exploring, or upgrading, this feature keeps you motivated while making every action meaningful and rewarding.</p>

<div className="cardContainer">
{cardsData.map((card, idx) => {
const IconComponent = card.icon;

return (
<motion.div
key={idx}
initial={{
opacity:0,
y:80,
rotateY: idx % 2 === 0 ? -28 : 28,
rotateX:6,
scale:.95
}}
whileInView={{
opacity:1,
y:0,
rotateY: idx % 2 === 0 ? -28 : 28,
rotateX:6,
scale:1
}}
whileHover={{
rotateY:0,
rotateX:0,
scale:1.04
}}
transition={{
duration:.6,
ease:"easeOut"
}}
className="card"
style={{backgroundColor:card.color}}
>

{/* <div className="vectorIcon">
<IconComponent size={30}/>
</div> */}
<img src="/images/bg_Feature_2.png" style={{width:'100%', height:'100%', position:'absolute',zIndex:-1, right:0,top:0, opacity:0.1}} />
<p className="title1">{card.title}</p>

<ul className="UL">
{card.bullets.map((bullet, i) => (
<li key={i} className="description1">
{bullet}
</li>
))}
</ul>

</motion.div>
);
})}
</div>

</div>
</div>
);
};

export default Features;