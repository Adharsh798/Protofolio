import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Eye, Upload, Sparkles, Zap } from "lucide-react";
import ResumeViewer from "./ResumeViewer";
import SectionEffects from "./SectionEffects";

const ResumeSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [resumeViewerOpen, setResumeViewerOpen] = useState(false);

  const handleEdit = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.doc,.docx";
    input.onchange = () => {
      console.log("File selected:", input.files?.[0]?.name);
    };
    input.click();
  };

  return (
    <section id="resume" className="relative overflow-hidden">
      <SectionEffects variant="accent" orbPosition="center" particles={8} />
      <div className="neon-line" />

      <div className="section-container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 06. Resume"}</p>
          <h2 className="section-title">My Resume</h2>
          <p className="section-subtitle">Everything you need to know — in one document</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mt-8">
          {/* View Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setResumeViewerOpen(true)}
            className="glass-card p-8 group cursor-pointer hover:border-primary/40 transition-all duration-500 hover:shadow-[var(--glow-cyan-strong)] relative overflow-hidden"
          >
            {/* Animated top border */}
            <motion.div
              className="absolute top-0 left-0 h-px bg-gradient-to-r from-primary/50 via-primary/30 to-transparent"
              initial={{ width: "0%" }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            />

            {/* Subtle glow pulse */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 pointer-events-none"
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <motion.div
                className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:shadow-[var(--glow-cyan)]"
                animate={inView ? { rotate: [0, 5, -5, 0] } : {}}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Eye className="w-7 h-7 text-primary group-hover:drop-shadow-[0_0_12px_hsl(195_100%_50%/0.6)] transition-all" />
              </motion.div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">View Resume</h3>
                <p className="text-sm text-muted-foreground mb-4">Take a look at what I bring to the table</p>
              </div>
              <motion.div
                className="flex items-center gap-2 text-primary font-heading text-xs tracking-wider uppercase"
                animate={inView ? { opacity: [0.5, 1, 0.5] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.span animate={{ rotate: [0, 180, 360] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
                  <Sparkles size={14} />
                </motion.span>
                Click here to see my potential
                <motion.span animate={{ rotate: [360, 180, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
                  <Sparkles size={14} />
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          {/* Edit Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            // onClick={handleEdit}
            className="glass-card p-8 group cursor-pointer hover:border-primary/40 transition-all duration-500 hover:shadow-[var(--glow-cyan-strong)] relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 right-0 h-px bg-gradient-to-l from-primary/50 via-primary/30 to-transparent"
              initial={{ width: "0%" }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            />

            <motion.div
              className="absolute inset-0 bg-gradient-to-tl from-primary/5 via-transparent to-primary/3 pointer-events-none"
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <motion.div
                className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:shadow-[var(--glow-cyan)]"
                animate={inView ? { rotate: [0, -5, 5, 0] } : {}}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Upload className="w-7 h-7 text-primary group-hover:drop-shadow-[0_0_12px_hsl(195_100%_50%/0.6)] transition-all" />
                </motion.div>
              </motion.div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">Edit Resume</h3>
                <p className="text-sm text-muted-foreground mb-4">Upload a new version of your resume</p>
              </div>
              <motion.div
                className="flex items-center gap-2 text-primary font-heading text-xs tracking-wider uppercase"
                animate={inView ? { opacity: [0.5, 1, 0.5] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                  <Zap size={14} />
                </motion.span>
                Adharsh, it's time to upgrade
                <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}>
                  <Zap size={14} />
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeViewer open={resumeViewerOpen} onOpenChange={setResumeViewerOpen} />
    </section>
  );
};

export default ResumeSection;
