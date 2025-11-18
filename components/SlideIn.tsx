import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  from?: "left" | "right" | "top" | "bottom";
};

export default function Box({
  children,
  delay = 0,
  duration = 0.5,
  from = "bottom",
}: Props) {
  const ref = useRef(null);

  
  const isInView = useInView(ref, {
    once: false,
    amount: 0.3, 
  });

  const directions = {
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
    top: { x: 0, y: -40 },
    bottom: { x: 0, y: 40 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[from] }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directions[from] }
      }
      transition={{ delay, duration }}
    >
      {children}
    </motion.div>
  );
}
