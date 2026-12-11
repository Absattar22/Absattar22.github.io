import { motion } from "framer-motion";
import { Briefcase, Users, GraduationCap, BookOpen, Building2, Calendar, MapPin, Monitor } from "lucide-react";

export const experiences = [
  {
    icon: Building2,
    title: "BlackRock Technologies — Flutter Developer",
    date: "Jan 2026 – Oct 2026",
    location: "Cairo, Egypt",
    mode: "Remote",
    points: [
      "Worked simultaneously across three different projects, contributing at various stages while keeping up with parallel deadlines.",
      "Focused on performance optimization across all projects, reducing render overhead and improving app startup and response times.",
      "Handled security concerns including secure storage, token management, and safe API communication across client-facing apps.",
      "Collaborated closely with the full team throughout the development cycle, attending syncs, reviewing peers' work, and delivering regular updates on progress and blockers.",
    ],
  },
  {
    icon: Briefcase,
    title: "Self-Employed — Flutter Developer",
    date: "Jul 2025 – Present",
    location: "Egypt",
    mode: "Remote",
    points: [
      "Delivered production-ready projects, managing the full lifecycle from design to Store deployment.",
      "Engineered scalable architectures using Bloc for state management and SQLite for offline data persistence.",
      "Integrated real-time push notifications and full localization for seamless multilingual experiences.",
    ],
  },
  {
    icon: BookOpen,
    title: "National Telecommunication Institute — Flutter Instructor (Part-time)",
    date: "Apr 2026 – May 2026",
    location: "North Sinai, Egypt",
    mode: "On-site",
    points: [
      "Delivered an intensive 90-hour Flutter course covering fundamentals to building full real-world applications.",
      "Provided continuous support and close follow-up with students to solve problems and enhance their skills.",
      "Guided students through hands-on projects to apply concepts and produce production-ready applications.",
    ],
  },
  {
    icon: Users,
    title: "Microsoft Student Club — Flutter Instructor",
    date: "Dec 2024 – Jul 2025",
    location: "Ismailia, Egypt",
    mode: "Remote",
    points: [
      "Empowered mobile app prototype innovation and drove club project innovation.",
      "Organized Flutter and Dart workshops, teaching more than 20 students how to develop apps.",
      "Directed managed projects within Agile platforms, meeting deadline milestones for prototypes.",
    ],
  },
  {
    icon: GraduationCap,
    title: "YAT Learning — Mobile App Developer Intern",
    date: "Apr 2024 – Oct 2024",
    location: "Cairo, Egypt",
    mode: "Hybrid",
    points: [
      "Designed Bloc architecture for efficient state management, enhancing app scalability.",
      "Integrated Firebase for secure authentication and real-time database functionality.",
      "Developed dynamic features using RESTful APIs, ensuring seamless data integration.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            My professional journey in mobile development.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-start mb-12 md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background z-10 mt-6" />

                {/* Card */}
                <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                  <div className="glass-card-hover p-6 group transition-all duration-300 hover:-translate-y-1">
                    <div className={`flex items-start gap-3 mb-4 ${isLeft ? "md:flex-row-reverse md:text-right" : ""}`}>
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center ring-1 ring-primary/20 group-hover:ring-accent/40 transition-all">
                        <Icon size={20} className="text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-sm sm:text-base leading-snug">
                          {exp.title}
                        </h3>
                        <div className={`mt-2 flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : ""}`}>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[11px] font-medium border border-accent/20">
                            <Calendar size={11} />
                            {exp.date}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-foreground/80 text-[11px] font-medium border border-primary/20">
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted/40 text-foreground/80 text-[11px] font-medium border border-glass-border">
                            <Monitor size={11} />
                            {exp.mode}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ul className={`space-y-2 ${isLeft ? "md:text-right" : ""}`}>
                      {exp.points.map((p, j) => (
                        <li
                          key={j}
                          className={`text-sm text-muted-foreground leading-relaxed relative pl-4 ${
                            isLeft ? "md:pl-0 md:pr-4" : ""
                          }`}
                        >
                          <span
                            className={`absolute top-2 w-1.5 h-1.5 rounded-full bg-accent/70 ${
                              isLeft ? "left-0 md:left-auto md:right-0" : "left-0"
                            }`}
                          />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
