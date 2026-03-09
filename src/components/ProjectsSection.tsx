import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Smartphone, Shield } from "lucide-react";
import SectionEffects from "./SectionEffects";

const projects = [
  {
    icon: Smartphone,
    title: "On-Road Vehicle Breakdown Help Assistance",
    subtitle: "Real-Time Android Application",
    description: "Developed an Android application for online mechanic appointment booking with Google Maps integration and real-time notifications, improving navigation efficiency and increasing appointment confirmations by 30%.",
    stack: ["XML", "Java", "Firebase"],
    accent: "from-primary to-accent",
  },
  {
    icon: Shield,
    title: "Real-Time DDoS Detection System",
    subtitle: "Cybersecurity & Machine Learning",
    description: "Developed a real-time DDoS detection system using traffic pattern analysis and behavior-based modeling to distinguish normal and abnormal network activity, ensuring precise and reliable attack identification.",
    stack: ["Python", "ML Algorithms", "Traffic Monitoring", "Data Analysis"],
    accent: "from-secondary to-primary",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative overflow-hidden">
      <SectionEffects variant="default" orbPosition="center" particles={7} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 03. Projects"}</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real-world solutions with impact</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-500 hover:shadow-[var(--glow-cyan)] relative overflow-hidden"
            >
              {/* Gradient accent top — animated width */}
              <motion.div
                className={`absolute top-0 left-0 h-px bg-gradient-to-r ${project.accent}`}
                initial={{ width: "0%" }}
                animate={inView ? { width: "100%" } : {}}
                transition={{ duration: 1, delay: 0.5 + i * 0.2, ease: "easeOut" }}
                style={{ opacity: 0.6 }}
              />

              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <project.icon className="w-5 h-5 text-primary" />
                </motion.div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">{project.title}</h3>
                  <p className="text-xs text-primary/70">{project.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="skill-chip text-xs">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
