const WaveWind = () => {
    return (
      <svg className="wave-wind" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <defs>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="10" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
  
          <linearGradient id="glassFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="white" stopOpacity="0.02"/>
          </linearGradient>
        </defs>
  
        {/* BACK WIND */}
        <path
          d="M0 260 Q300 160 600 260 T1200 260 L1200 500 L0 500 Z"
          fill="url(#glassFill)"
          opacity="0.25"
        >
          <animate
            attributeName="d"
            dur="18s"
            repeatCount="indefinite"
            values="
            M0 260 Q300 160 600 260 T1200 260 L1200 500 L0 500 Z;
            M0 260 Q300 320 600 260 T1200 260 L1200 500 L0 500 Z;
            M0 260 Q300 160 600 260 T1200 260 L1200 500 L0 500 Z
            "
          />
        </path>
  
        {/* MAIN WIND */}
        {/* <path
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
        </path> */}
  
        {/* WIND LINE 1 */}
        <path
          d="M0 210 Q300 120 600 210 T1200 210"
          stroke="white"
          strokeOpacity="0.25"
          strokeWidth="1.2"
          fill="none"
        >
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            values="
            M0 210 Q300 120 600 210 T1200 210;
            M0 210 Q300 260 600 210 T1200 210;
            M0 210 Q300 120 600 210 T1200 210
            "
          />
        </path>
  
        {/* WIND LINE 2 */}
        <path
          d="M0 180 Q300 80 600 180 T1200 180"
          stroke="white"
          strokeOpacity="0.18"
          strokeWidth="1"
          fill="none"
        >
          <animate
            attributeName="d"
            dur="14s"
            repeatCount="indefinite"
            values="
            M0 180 Q300 80 600 180 T1200 180;
            M0 180 Q300 260 600 180 T1200 180;
            M0 180 Q300 80 600 180 T1200 180
            "
          />
        </path>
  
      </svg>
    );
  };
  
  export default WaveWind;