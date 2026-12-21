import { motion, useScroll } from "framer-motion";
import { useMotionPreferences } from "./motion-context";
function AnimatedProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[60] pointer-events-none" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}
export default function ScrollProgress() {
  const { effectiveReduced } = useMotionPreferences();
  return effectiveReduced ? null : <AnimatedProgress />;
}
