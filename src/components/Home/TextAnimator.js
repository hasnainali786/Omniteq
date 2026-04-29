import { motion } from "framer-motion";
import "../../marketplace.css";

export function AnimatedText({ text, className = "" }) {
  const words = text.split(" ");

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.035
          }
        }
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", marginRight: "6px" }}
          variants={{
            hidden: {
              opacity: 0,
              y: 20,
              filter: "blur(8px)"
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            },
            exit: {
              opacity: 0,
              y: -10,
              filter: "blur(6px)"
            }
          }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}