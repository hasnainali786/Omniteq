const Orbit = () => {
    return (
      <svg width="300" height="200" viewBox="0 0 600 400" fill="none" style={{position:'absolute', zIndex:10,top:'30%' , right:'40%'}}>
        <svg width="600" height="400" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>

    <filter id="glow">
      <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>


    <radialGradient id="dot" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="white"/>
      <stop offset="100%" stop-color="white" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g filter="url(#glow)">
    

    <ellipse cx="300" cy="200" rx="220" ry="70"
      stroke="white"
      stroke-width="2.5"
      fill="none"
      transform="rotate(-25 300 200)">
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="-25 300 200"
        to="335 300 200"
        dur="12s"
        repeatCount="indefinite"/>
    </ellipse>


    <ellipse cx="300" cy="200" rx="220" ry="70"
      stroke="white"
      stroke-width="2.5"
      fill="none"
      transform="rotate(25 300 200)">
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="25 300 200"
        to="385 300 200"
        dur="14s"
        repeatCount="indefinite"/>
    </ellipse>


    <ellipse cx="300" cy="200" rx="220" ry="70"
      stroke="white"
      stroke-width="2.5"
      fill="none"
      transform="rotate(90 300 200)">
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="90 300 200"
        to="450 300 200"
        dur="18s"
        repeatCount="indefinite"/>
    </ellipse>

  </g>

  <circle cx="300" cy="200" r="4" fill="white" filter="url(#glow)"/>

</svg>
      </svg>
    );
  };
  
  export default Orbit;