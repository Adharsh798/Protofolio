import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import SectionEffects from "./SectionEffects";

const education = [
  {
    icon: GraduationCap,
    degree: "B.Tech in Computer Science & Engineering",
    school: "Rajiv Gandhi University of Knowledge Technologies, Nuzvid",
    period: "2021 – 2025",
    grade: "CGPA: 8.0",
  },
  {
    icon: BookOpen,
    degree: "Pre-University Course (PUC)",
    school: "RGUKT, Nuzvid",
    period: "2019 – 2021",
    grade: "CGPA: 8.9",
  },
  {
    icon: BookOpen,
    degree: "10th Class",
    school: "ZPHS, Srirangapatnam",
    period: "2018 – 2019",
    grade: "CGPA: 10.0",
  },
];

const certifications = [
  { title: "Cloud Computing NPTEL (Elite)", issuer: "IIT Kanpur" },
  { title: "OOPS in Java", issuer: "Great Learning" },
  { title: "SQL Course", issuer: "HackerRank" },
];

const EducationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative overflow-hidden">
      <SectionEffects variant="default" orbPosition="left" particles={6} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 05. Education"}</p>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Academic foundation & certifications</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.25 } }}
                className="glass-card p-5 hover:border-primary/20 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/40 group-hover:via-primary/20 group-hover:to-primary/0 transition-all duration-500" />
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: 10 }}
                  >
                    <edu.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-foreground">{edu.degree}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{edu.school}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-muted-foreground">{edu.period}</span>
                      <span className="text-xs text-primary font-medium">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Achievement */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card p-5 border-primary/20 hover:shadow-[var(--glow-cyan)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Pulsing glow for achievement */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="flex items-center gap-4 relative z-10">
                <motion.div
                  className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Award className="w-5 h-5 text-primary" />
                </motion.div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">Achievement</h3>
                  <p className="text-xs text-primary mt-1">10th Class Mandal 1st Rank (2019)</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-heading text-xs font-semibold text-primary tracking-widest uppercase mb-4">Certifications</h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: -4, transition: { duration: 0.25 } }}
                  className="glass-card p-5 hover:border-primary/20 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/0 group-hover:via-primary/30 group-hover:to-primary/0 transition-all duration-500" />
                  <h4 className="text-sm font-semibold text-foreground">{cert.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
