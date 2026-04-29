import { motion, useTransform } from "framer-motion";

const ITEM_WIDTH = 220;
const GAP = 40;
const STEP = ITEM_WIDTH + GAP;

const CarouselItem = ({ i, x, velocity, containerRef,image }) => {
  const baseX = i * STEP;

  const distance = useTransform(x, (latest) => {
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;

    return baseX + latest - centerOffset;
  });

  // 🎯 BIG center, small sides
  const scale = useTransform(distance, [-400, 0, 400], [0.6, 1.5, 0.6]);

  const opacity = useTransform(distance, [-500, 0, 500], [0.2, 1, 0.2]);

  const y = useTransform(distance, [-400, 0, 400], [60, -30, 60]);

  const rotateY = useTransform(distance, [-400, 0, 400], [35, 0, -35]);

  const z = useTransform(distance, [-400, 0, 400], [-300, 250, -300]);

  // ⚡ velocity effect
  const speedScale = useTransform(
    velocity,
    [-2000, 0, 2000],
    [0.9, 1, 0.9]
  );

  return (
    <motion.div
      style={{
        minWidth: ITEM_WIDTH,
        height: 360,
        marginRight: GAP,

        borderRadius: 30,

        background:"rgba(255,255,255,1)",

        backdropFilter: "blur(35px)",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        fontSize: 22,
        fontWeight: "bold",

        scale,
        opacity,
        y,
        rotateY,
        translateZ: z,
        overflow:'hidden',

        // boxShadow:
        //   "0 25px 80px rgba(0,0,0,0.35)",

        willChange: "transform",
      }}
    >
        
      {/* Item {(i % 10) + 1} */}
      <img src={image} style={{width:'auto', height:'100%'}} />
    </motion.div>
  );
};

export default CarouselItem;