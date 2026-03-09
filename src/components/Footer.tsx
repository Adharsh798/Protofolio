import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="relative border-t border-border/50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © 2026 Adharsh Kolli. It's not who I am underneath, but what I do that defines me !
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Adharsh798" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={16} />
          </a>
          <a href="https://linkedin.com/in/adharsh-kolli" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={16} />
          </a>
          <a href="mailto:adharshkolli@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
