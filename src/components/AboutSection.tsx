import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Server, Shield, Cloud } from "lucide-react";
import SectionEffects from "./SectionEffects";

const highlights = [
  { icon: Code2, title: "Frontend", desc: "React.js, TypeScript, modern UI development" },
  { icon: Server, title: "Backend", desc: "ASP.NET Core, RESTful APIs, Entity Framework" },
  { icon: Shield, title: "Security", desc: "JWT, RBAC, OTP verification, rate limiting" },
  { icon: Cloud, title: "Cloud", desc: "AWS, SQL Server, Firebase, deployment" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative overflow-hidden">
      <SectionEffects variant="cyber" orbPosition="right" particles={8} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 01. About"}</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Engineer · Builder · Problem Solver</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a Computer Science graduate from Rajiv Gandhi University of Knowledge Technologies (IIIT Nuzvid) with a strong foundation in building production-grade software systems.
            </p>
            <p>
              As an Associate Software Engineer Intern at CrugenIQ Technologies, I contributed to <span className="text-foreground font-medium">Cynterview</span> — an AI-powered recruitment platform — where I developed complete dashboard modules, integrated RESTful APIs, and architected a full authentication system with JWT security, multi-tenant RBAC, and email verification workflows.
            </p>
            <p>
              I'm passionate about crafting scalable, secure, and user-centric applications. I thrive at the intersection of frontend elegance and backend robustness, and I'm actively seeking impactful software engineering opportunities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                className="glass-card p-5 group hover:border-primary/30 transition-all duration-300 hover:shadow-[var(--glow-cyan)] relative overflow-hidden"
                whileHover={{ y: -4 }}
              >
                {/* Subtle top-edge glow on hover */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/40 transition-all duration-500" />
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                >
                  <item.icon className="w-6 h-6 text-primary mb-3 group-hover:drop-shadow-[0_0_8px_hsl(195_100%_50%/0.5)] transition-all" />
                </motion.div>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
