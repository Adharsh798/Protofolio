import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionEffects from "./SectionEffects";

const categories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "C#", "C", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", ".NET Core", "ASP.NET Web API", "Node.js", "RESTful APIs", "JWT"],
  },
  {
    title: "Cloud & Databases",
    skills: ["AWS", "SQL Server", "MySQL", "Firebase"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Linux", "Jira"],
  },
  {
    title: "Practices",
    skills: ["Agile", "Scrum", "REST API Design", "Debugging", "E2E Testing"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative overflow-hidden">
      <SectionEffects variant="cyber" orbPosition="right" particles={10} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 04. Skills"}</p>
          <h2 className="section-title">Tech Arsenal</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="glass-card p-5 hover:border-primary/20 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Animated top border that fills on scroll */}
              <motion.div
                className="absolute top-0 left-0 h-px bg-gradient-to-r from-primary/50 to-transparent"
                initial={{ width: "0%" }}
                animate={inView ? { width: "60%" } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: "easeOut" }}
              />
              <h3 className="font-heading text-xs font-semibold text-primary tracking-widest uppercase mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    className="skill-chip"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.1 + j * 0.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
