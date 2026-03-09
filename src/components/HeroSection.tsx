import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/adharsh.jpg";

const stats = [
  { label: "Experience", value: "SDE Intern" },
  { label: "Focus", value: "Full Stack" },
  { label: "Core Stack", value: "React · .NET · AWS" },
  { label: "Built", value: "Auth Systems · Dashboards" },
];

/** Orbiting ring of dots around profile image */
const OrbitRing = ({ radius, count, duration, reverse = false }: { radius: number; count: number; duration: number; reverse?: boolean }) => (
  <motion.div
    className="absolute inset-0 pointer-events-none"
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  >
    {Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * 360;
      const rad = (angle * Math.PI) / 180;
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      return (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 3,
            height: 3,
            left: "50%",
            top: "50%",
            transform: `translate(${x}px, ${y}px)`,
            background: "hsl(195 100% 50% / 0.5)",
            boxShadow: "0 0 6px hsl(195 100% 50% / 0.4)",
          }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      );
    })}
  </motion.div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
        
        {/* Floating particles in hero */}
        {Array.from({ length: 12 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${5 + (i * 61) % 90}%`,
              top: `${10 + (i * 37) % 80}%`,
              width: 3 + (i % 3) * 2,
              height: 3 + (i % 3) * 2,
              background: `radial-gradient(circle, hsl(195 100% 60% / 0.5), transparent 70%)`,
              boxShadow: `0 0 ${6 + i * 2}px hsl(195 100% 50% / 0.25)`,
            }}
            animate={{
              y: [0, -(20 + i * 5), 0],
              x: [0, (i % 2 === 0 ? 1 : -1) * 15, 0],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 5 + (i % 4) * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-primary font-mono text-sm tracking-widest uppercase mb-4"
            >
              {"// Welcome to my portfolio"}
            </motion.p>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight">
              <span className="text-foreground">Adharsh</span>{" "}
              <span className="gradient-text">Kolli</span>
            </h1>

            <p className="font-heading text-base sm:text-lg text-primary/80 tracking-wide mb-6 glow-text">
              Software Engineer · Full Stack Developer
            </p>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              I build modern software solutions across frontend, backend, cloud, and real-time systems — with hands-on experience in React, ASP.NET Core, SQL Server, AWS, and secure authentication workflows.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg font-medium text-sm tracking-wide bg-primary text-primary-foreground hover:shadow-[var(--glow-cyan-strong)] transition-all duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg font-medium text-sm tracking-wide border border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a href="https://github.com/Adharsh798" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/adharsh-kolli-3a9889397/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:adharshkolli@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right - profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-xl animate-glow-pulse" />
              
              {/* Orbiting particle rings */}
              <OrbitRing radius={170} count={8} duration={20} />
              <OrbitRing radius={195} count={6} duration={30} reverse />
              
              {/* Border ring */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1 bg-gradient-to-br from-primary via-secondary to-primary">
                <div className="w-full h-full rounded-full overflow-hidden bg-background p-1">
                  <img
                    src={profileImg}
                    alt="Adharsh Kolli - Software Engineer"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-1">{stat.label}</p>
              <p className="text-sm font-semibold text-foreground">{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <span className="text-xs font-mono tracking-widest">SCROLL</span>
            <ArrowDown size={16} className="animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
