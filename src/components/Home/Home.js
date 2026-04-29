import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Banner from './Banner';
import IntroCharacter from './IntroCharacter';
import Features from './Features';
import MarketPlace from './MarketPlace';
import DiamondCurrency from './Diamond';
import A2B2 from './A2B2';
import Footer from './Footer';

export default function Home() {

  return (
    <>
    <Header />
    <Banner />
    <IntroCharacter />
    <Features />

    <DiamondCurrency />
    <MarketPlace />

    {/* <A2B2 /> */}
    <Footer/>
    </>
  );
}