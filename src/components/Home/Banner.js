import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Orbit from './Orbit';
import WaveGlow from './WaveGlow';

const characters = [
  { name: 'Henry', image: 'images/characters/Henry1.png' },
  { name: 'Alex', image: 'images/characters/Alex1.png' },
  { name: 'James', image: 'images/characters/james2.png' },
];

// const bgColors = [
//   'linear-gradient(180deg, #97adf6 0%, #a9bdfc 10%, #dbe2f9 100%)',
//   'linear-gradient(180deg, #a7c708 0%,#e7f5a4 10%, #fafceb 100%)',
//   'linear-gradient(180deg, #ff9d9d 0%,#fcc0c0 10%, #fcebeb 100%)',
// ];
const bgColors = [
  'linear-gradient(180deg, #97adf6 0%, #6b8cfa 100%)',
  'linear-gradient(180deg, #a7c708 0%,#acc728 100%)',
  'linear-gradient(180deg, #ff9d9d 0%,#ff9d9d 100%)',
];

// const circleColors = ['#97adf6', '#a7c708', '#ff9d9d'];

const circleColors = ['#FF8A00', '#8B5CF6', '#14B8A6'];

export default function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % characters.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const currentCharacter = characters[index];

  return (
    <div className='bg-color' style={{ position: 'relative', overflow: 'hidden', height: '100vh' }}>
      
      {/* Background Layers */}
      <div className="bg-container" style={{ position: 'absolute', inset: 0, zIndex: -1 }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{
              background: bgColors[index],
              position: 'absolute',
              inset: 0,
            }}
          />
         
        </AnimatePresence>
        {/* <Orbit /> */}
        <WaveGlow />
      </div>
       <div className="hero-coins">
        {/* <img src="/images/coins/coin_02.png" className="coin coin1"/> */}
        <img src="/images/coins/coin_flip.webp" className="coin coin2"/>
        {/* <img src="/images/coins/coin_03.png" className="coin coin3"/> */}
        <img src="/images/coins/coin_flip.webp" className="coin coin4"/>
        <img src="/images/coins/coin_02.png" className="coin coin5"/>
      </div>
      

      <div className='hero-section'>

      
       
        <motion.div
          key={`circle-${index}`} // Unique key ensures re-triggering
          className='hero-heading-section'
          animate={{ backgroundColor: circleColors[index] }}
          transition={{ duration: 2.5, ease: 'easeInOut' }}
        >
          <p className='banner-heading'>Learn English the fun way through games.</p>
          <p className='banner-subHeading'>
            Discover new worlds, play exciting games, and learn with unforgettable characters.
          </p>
          <button className='btn-banner'>Learn English</button>
          <button className='btn-banner1'>Download</button>
        </motion.div>

        

 
        <div className='img-container1'>
          <div className='img-container' style={{ position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence initial={false}>
              <motion.img
                key={currentCharacter.image}
                src={currentCharacter.image}
                initial={{ x: '100%', opacity: 1 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '-100%', opacity: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className='banner-img'
                style={{ position: 'absolute', inset: 0 }}
              />
            </AnimatePresence>
          </div>

          <motion.p
            key={`name-${currentCharacter.name}`}
            className='banner-title-character'
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {currentCharacter.name}
          </motion.p>
        </div>
      </div>
    </div>
  );
}