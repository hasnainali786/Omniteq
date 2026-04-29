import React, { useEffect, useState } from "react";
import "../../Footer.css";
import WaveGlow from './WaveGlow';

const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];

const Footer = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Simulated user level (replace later with real data)
  const currentLevelIndex = 2; // B1

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = (scrollTop / height) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="footer">
         {/* <WaveGlow /> */}
      <div className='circle-white' style={{left:'-4%',top:'-6%'}} />
      <div className='circle-white' style={{right:'-4%',bottom:'-8%'}} />

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <h2 className="footer-logo">Omniteq</h2>
          <p className="footer-tagline">
            Learn English through immersive gameplay.
            <br />
            From A1 to C2 — level up your skills.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-col">
          <h3 className="footer-title">Levels</h3>
          <ul>
            {levels.map((lvl, i) => (
              <li key={i}>{lvl}</li>
            ))}
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h3 className="footer-title">Explore</h3>
          <ul>
            <li onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              Home
            </li>
            <li>Features</li>
            <li>Marketplace</li>
            <li>Leaderboard</li>
            <li>Support</li>
          </ul>
        </div>
      </div>

      {/* 🔥 CEFR PATH */}
      <div className="cefr-path">
        {levels.map((level, index) => (
          <div key={index} className="cefr-node">
            <div
              className={`node-circle ${
                index <= currentLevelIndex ? "active" : ""
              }`}
            >
              {level}
            </div>
            {/* {index !== levels.length - 1 && <div className="node-line"></div>} */}
          </div>
        ))}
      </div>

      {/* ⚡ XP BAR */}
      <div className="xp-container">
        <div className="xp-bar">
          <div
            className="xp-fill"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
        <span className="xp-label">
          Learning Progress {Math.round(scrollProgress)}%
        </span>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © {new Date().getFullYear()}  Omniteq • All rights reserved
      </div>
    </footer>
  );
};

export default Footer;