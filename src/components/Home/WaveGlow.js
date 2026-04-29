// const WaveGlow = () => {
//     return (
//       <svg className="wave-glow" viewBox="0 0 1200 400" preserveAspectRatio="none">
//         <defs>
//           <filter id="softGlow">
//             <feGaussianBlur stdDeviation="12" result="blur"/>
//             <feMerge>
//               <feMergeNode in="blur"/>
//               <feMergeNode in="SourceGraphic"/>
//             </feMerge>
//           </filter>
  
//           <linearGradient id="waveFill" x1="0%" y1="0%" x2="0%" y2="100%">
//             <stop offset="0%" stopColor="white" stopOpacity="0.25"/>
//             <stop offset="100%" stopColor="white" stopOpacity="0"/>
//           </linearGradient>
//         </defs>
  
//         <path
//           d="
//           M0 220
//           Q300 120 600 220
//           T1200 220
//           L1200 400
//           L0 400
//           Z
//           "
//           fill="url(#waveFill)"
//           filter="url(#softGlow)"
//         >
//           <animate
//             attributeName="d"
//             dur="12s"
//             repeatCount="indefinite"
//             values="
//             M0 220 Q300 120 600 220 T1200 220 L1200 400 L0 400 Z;
//             M0 220 Q300 320 600 220 T1200 220 L1200 400 L0 400 Z;
//             M0 220 Q300 120 600 220 T1200 220 L1200 400 L0 400 Z
//             "
//           />
//         </path>
//       </svg>
//     );
//   };

//   export default WaveGlow;


const WaveGlow = () => {
    return (
      <svg className="wave-glow" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <defs>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
  
          <linearGradient id="glassFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="white" stopOpacity="0.05"/>
          </linearGradient>
  
          {/* SMALLER GRID */}
          <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
            <path
              d="M25 0 L0 0 0 25"
              fill="none"
              stroke="white"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
  
        {/* BACK LAYER */}
        <path
          d="M0 260 Q300 160 600 260 T1200 260 L1200 500 L0 500 Z"
          fill="url(#glassFill)"
          opacity="0.35"
        />
  
        {/* MAIN WAVE */}
        <path
          d="M0 230 Q300 100 600 230 T1200 230 L1200 500 L0 500 Z"
          fill="url(#glassFill)"
          filter="url(#softGlow)"
        >
          <animate
            attributeName="d"
            dur="12s"
            repeatCount="indefinite"
            values="
            M0 230 Q300 100 600 230 T1200 230 L1200 500 L0 500 Z;
            M0 230 Q300 360 600 230 T1200 230 L1200 500 L0 500 Z;
            M0 230 Q300 100 600 230 T1200 230 L1200 500 L0 500 Z
            "
          />
        </path>
  
        {/* GRID LAYER */}
        <path
          d="M0 230 Q300 100 600 230 T1200 230 L1200 500 L0 500 Z"
          fill="url(#grid)"
          opacity="0.45"
        />
  
        {/* TOP LIGHT EDGE */}
        <path
          d="M0 230 Q300 100 600 230 T1200 230"
          stroke="white"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    );
  };
  
  export default WaveGlow;