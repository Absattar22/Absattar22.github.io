import { motion } from "framer-motion";
import { Mail, Phone, GraduationCap, Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <section id="contact" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Let's Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's build something great together!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <GraduationCap size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Education</p>
                <p className="text-foreground font-medium">Suez Canal University — Faculty of Computers & Informatics</p>
                <p className="text-xs text-muted-foreground">2021 – 2025</p>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Mail size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a href="mailto:zeyadabdelsattar@gmail.com" className="text-foreground hover:text-accent transition-colors font-medium">
                  zeyadabdelsattar@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Phone size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <a href="tel:+201201535703" className="text-foreground hover:text-accent transition-colors font-medium">
                  +201201535703
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-16 text-sm text-muted-foreground flex items-center justify-center gap-1">
          Built with <Heart size={14} className="text-accent" /> by Zeyad Abdelsattar
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
