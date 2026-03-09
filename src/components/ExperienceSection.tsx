import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import SectionEffects from "./SectionEffects";

const experiences = [
  {
    title: "Associate Software Engineer Intern",
    company: "CrugenIQ Technologies",
    location: "Hyderabad",
    period: "September 2025 – February 2026",
    highlights: [
      "Contributed to Cynterview, an AI-powered recruitment platform, developing end-to-end Applications and Profile pages for the HR Dashboard module from scratch",
      "Integrated RESTful APIs with ASP.NET Core backend; implemented real-time filtering and sorting for large datasets using Entity Framework Core",
      "Architected complete authentication system with JWT-based security, multistep email verification with OTP, forgot/reset password flows with rate limiting, and multi-tenant RBAC (Owner, Admin, Recruiter, Viewer)",
      "Performed end-to-end testing, identified and resolved 50+ critical issues across API integration, auth flows, and UI validation",
    ],
    stack: ["React.js", "ASP.NET Core", "SQL Server", "AWS"],
  },
  {
    title: "React Developer",
    company: "IIIT Nuzvid",
    location: "Nuzvid",
    period: "May 2024 – July 2024",
    highlights: [
      "Designed and developed a safety management web application to improve workplace safety in industrial environments",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React.js"],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative overflow-hidden">
      <SectionEffects variant="accent" orbPosition="left" particles={6} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 02. Experience"}</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">Building real-world software at scale</p>
        </motion.div>

        <div className="relative">
          {/* Animated timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px hidden md:block overflow-hidden">
            <div className="w-full h-full bg-border" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary/60 via-primary/30 to-transparent"
              initial={{ height: 0 }}
              animate={inView ? { height: "100%" } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
            />
          </div>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="md:pl-12 relative"
              >
                {/* Animated timeline dot */}
                <motion.div
                  className="absolute left-2.5 top-6 w-3 h-3 rounded-full bg-primary hidden md:block"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1, boxShadow: ["0 0 0px hsl(195 100% 50% / 0.5)", "0 0 12px hsl(195 100% 50% / 0.5)", "0 0 0px hsl(195 100% 50% / 0.5)"] } : {}}
                  transition={{ scale: { duration: 0.4, delay: 0.4 + i * 0.15 }, boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                />

                <motion.div
                  className="glass-card p-6 hover:border-primary/20 transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ y: -2 }}
                >
                  {/* Top edge glow */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/30 transition-all duration-500" />
                  
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-heading text-base sm:text-lg font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-primary text-sm font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar size={12} />{exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} />{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="skill-chip text-xs">{tech}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
