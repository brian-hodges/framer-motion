import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

import whiteImg from "./white.png";

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const edgeRef = useRef<HTMLSpanElement>(null);

  // Animate the fade position from right to left (100% to 0%)
  const bottomHeight = useTransform(scrollYProgress, [0.3, 1], ["45%", "55%"]);

  const fadeOutRight = useTransform(scrollYProgress, [0, 0.4], [0, 125]);
  const fadeOutLeft = useTransform(scrollYProgress, [0.1, 0.4], [0, 100]);
  const fadeOut = useMotionTemplate`linear-gradient(to left, transparent ${fadeOutLeft}%, black ${fadeOutRight}%)`;

  const edgeShift = useTransform(scrollYProgress, [0.1, 0.4], [0, -20]);
  const dotFadeOut = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const bgPos = useTransform(
    scrollYProgress,
    [0.52, 0.9],
    ["0% -120%", "0% 51%"]
  );

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <motion.div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: bottomHeight,
            backgroundColor: "#555555",
          }}
        />
        <div className="relative flex items-center text-3xl font-bold">
          {/* Masked phrase */}
          <motion.span
            style={{
              maskImage: fadeOut,
              WebkitMaskImage: fadeOut,
              transition: "mask-image 0.2s, -webkit-mask-image 0.2s",
            }}
            className="text-black"
          >
            Traditional methods won't give you an&nbsp;
          </motion.span>

          <span className="relative inline-block">
            <motion.span
              style={{
                x: edgeShift,
                position: "absolute",
                top: 0,
                left: 0,
              }}
              className="text-black"
            >
              edge
            </motion.span>

            <motion.span
              ref={edgeRef}
              style={{
                display: "inline-block",
                transform: `translateX(-20px)`,
                backgroundImage: `url(${whiteImg})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: bgPos,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              edge
            </motion.span>
          </span>

          <motion.span></motion.span>

          <motion.span style={{ opacity: dotFadeOut }} className="text-black">
            .
          </motion.span>
        </div>
      </div>
    </div>
  );
}
