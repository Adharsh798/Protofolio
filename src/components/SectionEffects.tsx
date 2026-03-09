import { motion } from "framer-motion";

/** Animated grid overlay that fades in */
const AnimatedGrid = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
    <div
      className="w-full h-full"
      style={{
        backgroundImage:
          "linear-gradient(hsl(195 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
  </div>
);

/** Floating particles that drift and glow */
const FloatingParticles = ({ count = 8 }: { count?: number }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: `${5 + (i * 67) % 90}%`,
    y: `${10 + (i * 43) % 80}%`,
    size: 3 + (i % 3) * 2,
    delay: i * 0.6,
    duration: 5 + (i % 4) * 2,
    drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 8),
  }));

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, hsl(195 100% 60% / 0.6), hsl(195 100% 50% / 0) 70%)`,
            boxShadow: `0 0 ${p.size * 3}px hsl(195 100% 50% / 0.3)`,
          }}
          animate={{
            y: [0, -30 - p.drift, 0],
            x: [0, p.drift * 0.5, 0],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </>
  );
};

/** Glowing orb with breathing animation */
const GlowOrb = ({ position = "left" }: { position?: "left" | "right" | "center" }) => {
  const posClass =
    position === "left"
      ? "top-1/4 -left-32"
      : position === "right"
      ? "bottom-1/4 -right-32"
      : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";

  return (
    <motion.div
      className={`absolute ${posClass} w-80 h-80 rounded-full pointer-events-none`}
      style={{
        background:
          "radial-gradient(circle, hsl(195 100% 50% / 0.08), hsl(260 60% 55% / 0.04) 50%, transparent 70%)",
      }}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.3, 0.7, 0.3],
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
};

/** Animated corner brackets with glow */
const CornerBrackets = () => (
  <>
    {/* Top-left bracket */}
    <motion.div
      className="absolute top-4 left-4 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.2, 0.7, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="w-8 h-px bg-gradient-to-r from-primary/60 to-transparent" />
      <div className="h-8 w-px bg-gradient-to-b from-primary/60 to-transparent" />
    </motion.div>
    {/* Top-right bracket */}
    <motion.div
      className="absolute top-4 right-4 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.2, 0.7, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    >
      <div className="w-8 h-px bg-gradient-to-l from-primary/60 to-transparent ml-auto" />
      <div className="h-8 w-px bg-gradient-to-b from-primary/60 to-transparent ml-auto" />
    </motion.div>
    {/* Bottom-left bracket */}
    <motion.div
      className="absolute bottom-4 left-4 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.2, 0.7, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    >
      <div className="h-8 w-px bg-gradient-to-t from-primary/60 to-transparent" />
      <div className="w-8 h-px bg-gradient-to-r from-primary/60 to-transparent" />
    </motion.div>
    {/* Bottom-right bracket */}
    <motion.div
      className="absolute bottom-4 right-4 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.2, 0.7, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
    >
      <div className="h-8 w-px bg-gradient-to-t from-primary/60 to-transparent ml-auto" />
      <div className="w-8 h-px bg-gradient-to-l from-primary/60 to-transparent ml-auto" />
    </motion.div>
  </>
);

/** Horizontal laser line that sweeps across */
const LaserSweep = ({ top = "30%", direction = "ltr" }: { top?: string; direction?: "ltr" | "rtl" }) => (
  <motion.div
    className="absolute h-px pointer-events-none"
    style={{ top, left: 0, width: "100%" }}
  >
    <motion.div
      className="h-full w-24"
      style={{
        background: `linear-gradient(${direction === "ltr" ? "90deg" : "270deg"}, transparent, hsl(195 100% 50% / 0.4), hsl(195 100% 50% / 0.1), transparent)`,
        boxShadow: "0 0 8px hsl(195 100% 50% / 0.3)",
      }}
      animate={{ x: direction === "ltr" ? ["-10%", "1000%"] : ["1000%", "-10%"] }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
    />
  </motion.div>
);

/** Binary rain effect — subtle falling digits */
const BinaryRain = ({ columns = 3 }: { columns?: number }) => {
  const cols = Array.from({ length: columns }, (_, i) => ({
    id: i,
    x: `${15 + (i * 70) / columns}%`,
    delay: i * 1.5,
    duration: 6 + (i % 3) * 2,
  }));

  return (
    <>
      {cols.map((col) => (
        <motion.div
          key={col.id}
          className="absolute text-primary/10 font-mono text-[10px] leading-tight pointer-events-none select-none whitespace-pre"
          style={{ left: col.x, top: "-5%" }}
          animate={{ y: ["-10%", "110%"], opacity: [0, 0.4, 0.4, 0] }}
          transition={{
            duration: col.duration,
            repeat: Infinity,
            ease: "linear",
            delay: col.delay,
          }}
        >
          {"1\n0\n1\n1\n0\n0\n1\n0\n1\n1\n0\n1"}
        </motion.div>
      ))}
    </>
  );
};

/** Circuit trace lines */
const CircuitTraces = () => (
  <>
    <motion.svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M 0 20 L 15 20 L 20 25 L 40 25"
        fill="none"
        stroke="hsl(195 100% 50% / 0.1)"
        strokeWidth="0.15"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M 100 70 L 85 70 L 80 75 L 60 75"
        fill="none"
        stroke="hsl(195 100% 50% / 0.1)"
        strokeWidth="0.15"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      <motion.path
        d="M 50 0 L 50 10 L 55 15 L 55 30"
        fill="none"
        stroke="hsl(260 60% 55% / 0.08)"
        strokeWidth="0.15"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
    </motion.svg>
  </>
);

interface SectionEffectsProps {
  variant?: "default" | "minimal" | "accent" | "cyber";
  particles?: number;
  orbPosition?: "left" | "right" | "center";
}

const SectionEffects = ({
  variant = "default",
  particles = 8,
  orbPosition = "left",
}: SectionEffectsProps) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Always show particles and orb */}
    <FloatingParticles count={particles} />
    <GlowOrb position={orbPosition} />

    {/* Default: grid + brackets */}
    {variant === "default" && (
      <>
        <AnimatedGrid />
        <CornerBrackets />
      </>
    )}

    {/* Accent: laser sweeps + circuits */}
    {variant === "accent" && (
      <>
        <LaserSweep top="25%" direction="ltr" />
        <LaserSweep top="75%" direction="rtl" />
        <CircuitTraces />
        <CornerBrackets />
      </>
    )}

    {/* Cyber: binary rain + grid + circuits */}
    {variant === "cyber" && (
      <>
        <AnimatedGrid />
        <BinaryRain columns={4} />
        <CircuitTraces />
        <CornerBrackets />
      </>
    )}

    {/* Minimal: just particles + orb (already rendered) */}
  </div>
);

export default SectionEffects;
