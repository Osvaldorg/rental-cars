"use client";

import { motion, useAnimation, useInView, Transition } from "framer-motion";
import { useEffect, useRef } from "react";

export type RevealProps = {
  children: React.ReactNode;
  className?: string;
  position: "right" | "bottom" | "left" | "top";
  delay?: number;
};

export const fadeIn = (position: RevealProps["position"], delay?: number) => {
  const transition: Transition = {
    type: "tween",
    duration: 1.4,
    delay: delay ?? 0.5,
    ease: [0.25, 0.25, 0.25, 0.75],
  };

  return {
    visible: {
      y: 0,
      x: 0,
      opacity: 1,
      transition,
    },
    hidden: {
      y: position === "bottom" ? 80 : position === "top" ? -80 : 0,
      x: position === "right" ? 80 : position === "left" ? -80 : 0,
      opacity: 0,
    },
  };
};

export function Reveal(props: RevealProps) {
  const { children, position, className, delay } = props;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        className={className}
        variants={fadeIn(position, delay)}
        initial="hidden"
        animate={controls}
        exit="hidden"
      >
        {children}
      </motion.div>
    </div>
  );
}