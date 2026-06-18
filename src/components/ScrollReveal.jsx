import { motion } from "framer-motion";

// Slow, intentional reveal. Used everywhere to give the site its
// "expensive, unhurried" cadence. Honours prefers-reduced-motion via
// Framer's reducedMotion respecting the CSS media query in index.css.
export default function ScrollReveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
