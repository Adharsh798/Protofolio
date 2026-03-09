import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import SectionEffects from "./SectionEffects";

const contactLinks = [
  { icon: Mail, label: "adharshkolli@gmail.com", href: "mailto:adharshkolli@gmail.com" },
  { icon: Phone, label: "+91-7386451216", href: "tel:+917386451216" },
  { icon: Github, label: "Adharsh798", href: "https://github.com/Adharsh798" },
  { icon: Linkedin, label: "Adharsh Kolli", href: "https://www.linkedin.com/in/adharsh-kolli-3a9889397/" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative overflow-hidden">
      <SectionEffects variant="cyber" orbPosition="center" particles={8} />
      <div className="neon-line" />
      <div className="section-container relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-primary font-mono text-xs tracking-widest uppercase mb-3">{"// 07. Contact"}</p>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Let's build something great together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              I'm currently looking for software engineering opportunities. Whether you have a role, a project idea, or just want to connect — feel free to reach out.
            </p>
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card hover:border-primary/30 transition-all duration-300 group relative overflow-hidden"
                initial={{ opacity: 0, x: -15 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/0 group-hover:bg-primary/40 transition-all duration-300" />
                <link.icon className="w-5 h-5 text-primary group-hover:drop-shadow-[0_0_8px_hsl(195_100%_50%/0.5)] transition-all" />
                <span className="text-sm text-foreground">{link.label}</span>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form className="glass-card p-6 space-y-4 relative overflow-hidden group" onSubmit={(e) => e.preventDefault()}>
              {/* Subtle corner accents */}
              <div className="absolute top-0 left-0 w-8 h-px bg-primary/30" />
              <div className="absolute top-0 left-0 h-8 w-px bg-primary/30" />
              <div className="absolute bottom-0 right-0 w-8 h-px bg-primary/30" />
              <div className="absolute bottom-0 right-0 h-8 w-px bg-primary/30" />

              <div>
                <label className="text-xs text-muted-foreground font-mono tracking-wider uppercase block mb-2">Name</label>
                <input
                  type="text"
                  className="w-full bg-muted/30 border border-border/50 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono tracking-wider uppercase block mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-muted/30 border border-border/50 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono tracking-wider uppercase block mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-muted/30 border border-border/50 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>
              <motion.button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm tracking-wide bg-primary text-primary-foreground hover:shadow-[var(--glow-cyan-strong)] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={16} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
