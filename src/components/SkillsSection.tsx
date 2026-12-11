import { motion } from "framer-motion";

const technicalSkills = [
  "Flutter", "Dart", "OOP", "Firebase", "Bloc", "MVVM", "SQLite", "Hive",
  "Clean Architecture", "Dependency Injection", "Retrofit",
  "Localization", "CI/CD", "REST APIs", "Agile Development",
  "Version Control", "UI/UX", "Push Notification", "SOLID Principles",
];

const devTools = ["Antigravity", "VS Code", "Android Studio", "Postman"];

const softSkills = [
  "Problem Solving", "Leadership", "Team Collaboration", "Negotiation",
  "Communication", "Time Management", "Presentation Skills",
  "Self-motivation", "Responsibility", "Discipline", "Attention To Details",
];

const SkillBadge = ({ skill, i }: { skill: string; i: number }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay: i * 0.05 }}
    whileHover={{ y: -4, scale: 1.05 }}
    className="inline-block px-4 py-2 rounded-full glass-card border border-glass-border text-sm font-medium text-foreground hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all cursor-default"
  >
    {skill}
  </motion.span>
);

const SkillsSection = () => {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Skills & Tools</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-accent mb-4 font-medium">Technical</h3>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((s, i) => (
                <SkillBadge key={s} skill={s} i={i} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-accent mb-4 font-medium">Developer Tools</h3>
            <div className="flex flex-wrap gap-3">
              {devTools.map((s, i) => (
                <SkillBadge key={s} skill={s} i={i} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-accent mb-4 font-medium">Soft Skills</h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((s, i) => (
                <SkillBadge key={s} skill={s} i={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
