import { motion } from "framer-motion";

interface ChakkiWheelProps {
  className?: string;
  size?: number;
  spinning?: boolean;
}

/** Signature element: stylised flour-mill grinding stone (chakki) with radiating grooves. */
export default function ChakkiWheel({ className = "", size = 64, spinning = true }: ChakkiWheelProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={spinning ? { rotate: 360 } : undefined}
      transition={spinning ? { repeat: Infinity, duration: 22, ease: "linear" } : undefined}
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.9" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
      <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.9" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 50 + 12 * Math.cos(angle);
        const y1 = 50 + 12 * Math.sin(angle);
        const x2 = 50 + 44 * Math.cos(angle);
        const y2 = 50 + 44 * Math.sin(angle);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        );
      })}
    </motion.svg>
  );
}
