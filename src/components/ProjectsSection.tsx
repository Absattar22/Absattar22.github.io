import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Smartphone, Github, ChevronLeft, ChevronRight, Play, type LucideIcon } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useIsMobile } from "@/hooks/use-mobile";

import sportify1 from "@/assets/sportify-1.png";
import sportify2 from "@/assets/sportify-2.png";
import sportify3 from "@/assets/sportify-3.png";
import sportify4 from "@/assets/sportify-4.png";

import einburgerung1 from "@/assets/einburgerung-1.jpeg";
import einburgerung2 from "@/assets/einburgerung-2.jpeg";
import einburgerung3 from "@/assets/einburgerung-3.jpeg";
import einburgerung4 from "@/assets/einburgerung-4.jpeg";

import flicko1 from "@/assets/flicko-1.png";
import flicko2 from "@/assets/flicko-2.png";
import flicko3 from "@/assets/flicko-3.png";
import flicko4 from "@/assets/flicko-4.png";
import flicko5 from "@/assets/flicko-5.png";

import notiva1 from "@/assets/notiva-1.png";
import notiva2 from "@/assets/notiva-2.png";
import notiva3 from "@/assets/notiva-3.png";
import notiva4 from "@/assets/notiva-4.png";

import healr1 from "@/assets/healr-1.jpeg";
import healr2 from "@/assets/healr-2.jpeg";
import healr3 from "@/assets/healr-3.jpeg";
import healr4 from "@/assets/healr-4.jpeg";
import healr5 from "@/assets/healr-5.jpeg";
import healr6 from "@/assets/healr-6.jpeg";
import healr7 from "@/assets/healr-7.jpeg";
import healr8 from "@/assets/healr-8.jpeg";

import banter1 from "@/assets/banter-1.jpeg";
import banter2 from "@/assets/banter-2.jpeg";

import scoop1 from "@/assets/scoop-1.jpeg";
import scoop2 from "@/assets/scoop-2.jpeg";
import scoop3 from "@/assets/scoop-3.jpeg";
import scoop4 from "@/assets/scoop-4.jpeg";
import dietrush1 from "@/assets/dietrush-1.png";
import dietrush2 from "@/assets/dietrush-2.png";
import dietrush3 from "@/assets/dietrush-3.jpeg";
import dietrush4 from "@/assets/dietrush-4.png";
import dietrush5 from "@/assets/dietrush-5.png";

import zeroClientDiscover from "@/assets/zero-client-discover.webp";
import zeroClientBooking from "@/assets/zero-client-booking.webp";
import zeroBarberQueue from "@/assets/zero-barber-queue.webp";
import zeroBusinessOverview from "@/assets/zero-business-overview.webp";

interface Project {
  title: string;
  desc: string;
  links: { label: string; href: string }[];
  icon: LucideIcon;
  tags: string[];
  screenshots: string[];
  video?: {
    desktop: string;
    mobile: string;
  };
}

const projects: Project[] = [
  {
    title: "Diet Rush",
    desc: "Healthy meal-subscription and nutrition tracking app with custom meal plans, progress tracking, admin dashboard, and real-time notifications.",
    links: [
      { label: "GitHub", href: "https://github.com/Absattar22/Diet_Rush" },
    ],
    icon: Smartphone,
    tags: ["Flutter", "Bloc", "Firebase", "Meal Plans"],
    screenshots: [dietrush1, dietrush2, dietrush3, dietrush4, dietrush5],
    video: {
      desktop: `${import.meta.env.BASE_URL}videos/dietrush-desktop.mp4`,
      mobile: `${import.meta.env.BASE_URL}videos/dietrush-mobile.mp4`,
    },
  },
  {
    title: "Zero",
    desc: "Barber booking and shop management app for Egypt, with queue tracking, appointment scheduling, branch management, and business insights.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.asereid.zeroApp&pli=1" },
      { label: "App Store", href: "https://apps.apple.com/eg/app/zero-barber-booking/id6805975686" },
    ],
    icon: Smartphone,
    tags: ["Flutter", "Bookings", "Queue Management", "Branch Analytics"],
    screenshots: [
      zeroClientDiscover,
      zeroClientBooking,
      zeroBarberQueue,
      zeroBusinessOverview,
    ],
  },
  {
    title: "Sportify",
    desc: "Sports Court Booking App with full booking system, Admin Panel, and real-time push notifications.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ssportify.sportify" },
      { label: "App Store", href: "https://apps.apple.com/eg/app/sportify-%D8%B3%D8%A8%D9%88%D8%B1%D8%AA%D9%8A%D9%81%D8%A7%D9%8A/id6808389941" },
    ],
    icon: Smartphone,
    tags: ["Flutter", "Bloc", "Firebase", "Notifications"],
    screenshots: [sportify1, sportify2, sportify3, sportify4],
  },
  {
    title: "Einbürgerungstest 2025 AI",
    desc: "German citizenship test app — multilingual, Firestore-backed with Bloc architecture.",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.aiappsculptor.einburgerungstestde" }],
    icon: Smartphone,
    tags: ["Flutter", "Firestore", "AI", "Localization"],
    screenshots: [einburgerung1, einburgerung2, einburgerung3, einburgerung4],
  },
  {
    title: "Flicko",
    desc: "Movie recommendations app with cinema tracker, favorites, and personalized suggestions.",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zeyad.flicko" }],
    icon: Smartphone,
    tags: ["Flutter", "REST API", "Bloc"],
    screenshots: [flicko1, flicko2, flicko3, flicko4, flicko5],
  },
  {
    title: "Healr",
    desc: "Healthcare app to search doctors, book appointments, track real-time wait times, with Google Maps & FCM reminders.",
    links: [{ label: "GitHub", href: "https://github.com/Absattar22/Healr" }],
    icon: Github,
    tags: ["Flutter", "MVVM", "Google Maps", "FCM"],
    screenshots: [healr1, healr2, healr3, healr4, healr5, healr6, healr7, healr8],
  },
  {
    title: "Notifa",
    desc: "Offline note app with local database storage, search, and intuitive management.",
    links: [{ label: "GitHub", href: "https://github.com/Absattar22/Notiva" }],
    icon: Github,
    tags: ["Flutter", "Hive", "Bloc"],
    screenshots: [notiva1, notiva2, notiva3, notiva4],
  },
  {
    title: "Banter",
    desc: "Real-time chat app powered by Google Gemini AI with Firebase Auth, live typing indicators, and smooth UX.",
    links: [{ label: "GitHub", href: "https://github.com/Absattar22/Banter" }],
    icon: Github,
    tags: ["Flutter", "Gemini AI", "Firebase Auth"],
    screenshots: [banter1, banter2],
  },
  {
    title: "The Scoop App",
    desc: "Modern news app fetching categorized articles from a REST API, with WebView for seamless in-app reading.",
    links: [{ label: "GitHub", href: "https://github.com/Absattar22/The_Scoop" }],
    icon: Github,
    tags: ["Flutter", "REST API", "WebView"],
    screenshots: [scoop1, scoop2, scoop3, scoop4],
  },
  {
    title: "Hodor",
    desc: "QR Attendance App with secure scanning and attendance statistics dashboard.",
    links: [{ label: "GitHub", href: "https://github.com/Absattar22/Hodoor" }],
    icon: Github,
    tags: ["Flutter", "QR", "Bloc"],
    screenshots: [],
  },
];

const PhoneFrameVideo = ({
  video,
  title,
}: {
  video: { desktop: string; mobile: string };
  title: string;
}) => {
  const isMobile = useIsMobile();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeSrc = isFullscreen && !isMobile ? video.desktop : video.mobile;

  useEffect(() => {
    const handleFullscreenChange = () => {
      const el = videoRef.current;
      if (!el) return;
      const entering = document.fullscreenElement === el;
      const savedTime = el.currentTime;
      const wasPlaying = !el.paused;

      setIsFullscreen(entering);

      const restorePlayback = () => {
        el.currentTime = savedTime;
        if (wasPlaying) {
          el.play().catch(() => {});
        }
        el.removeEventListener("loadedmetadata", restorePlayback);
      };
      el.addEventListener("loadedmetadata", restorePlayback);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div
      className="relative mb-4 group/carousel"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className="relative mx-auto w-[220px] h-[400px]">
        <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-foreground/10 via-foreground/5 to-transparent border border-foreground/10 shadow-[0_20px_60px_-20px_hsl(var(--primary)/0.5)]" />
        <div className="absolute inset-2 rounded-[1.8rem] overflow-hidden bg-background border border-foreground/10">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-foreground/80 rounded-full z-20 pointer-events-none" />
          <video
            ref={videoRef}
            src={activeSrc}
            controls
            playsInline
            preload="metadata"
            aria-label={`${title} promo video`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

const ResponsiveVideoDialog = ({
  video,
  title,
}: {
  video: { desktop: string; mobile: string };
  title: string;
}) => {
  const isMobile = useIsMobile();
  const src = isMobile ? video.mobile : video.desktop;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="default">
          <Play size={14} aria-hidden="true" />
          Watch Promo
        </Button>
      </DialogTrigger>
      <DialogContent className={isMobile ? "max-w-[320px] p-4" : "max-w-4xl p-4"}>
        <DialogHeader>
          <DialogTitle>{title} — Promo Video</DialogTitle>
        </DialogHeader>
        <div
          className={
            isMobile
              ? "relative mx-auto w-full max-w-[260px] aspect-[9/16] rounded-2xl overflow-hidden bg-background border border-foreground/10"
              : "relative w-full aspect-video rounded-xl overflow-hidden bg-background border border-foreground/10"
          }
        >
          <video
            key={src}
            src={src}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={`${title} promo video (${isMobile ? "mobile" : "desktop"})`}
            className="w-full h-full object-cover"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

const ScreenshotCarousel = ({ screenshots }: { screenshots: string[] }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + screenshots.length) % screenshots.length);
  }, [screenshots.length]);

  useEffect(() => {
    if (screenshots.length <= 1) return;
    const interval = setInterval(() => paginate(1), 4000);
    return () => clearInterval(interval);
  }, [screenshots.length, paginate]);

  if (screenshots.length === 0) return null;

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0, rotateY: d > 0 ? 25 : -25, scale: 0.85 }),
    center: { x: 0, opacity: 1, rotateY: 0, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, rotateY: d > 0 ? -25 : 25, scale: 0.85 }),
  };

  // Adjacent images for stacked preview
  const prevIdx = (current - 1 + screenshots.length) % screenshots.length;
  const nextIdx = (current + 1) % screenshots.length;

  return (
    <div
      className="relative mb-4 group/carousel"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
      style={{ perspective: "1200px" }}
    >
      {/* Ambient glow */}
      <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent blur-2xl opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Phone-shaped frame */}
      <div className="relative mx-auto w-[220px] h-[400px]">
        {/* Outer device shell */}
        <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-foreground/10 via-foreground/5 to-transparent border border-foreground/10 shadow-[0_20px_60px_-20px_hsl(var(--primary)/0.5)]" />

        {/* Side stacked previews */}
        {screenshots.length > 1 && (
          <>
            <motion.img
              key={`prev-${prevIdx}`}
              src={screenshots[prevIdx]}
              alt=""
              aria-hidden
              className="absolute top-1/2 -left-10 w-24 h-44 rounded-xl object-cover opacity-40 blur-[1px] -translate-y-1/2 -rotate-12 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.5 }}
            />
            <motion.img
              key={`next-${nextIdx}`}
              src={screenshots[nextIdx]}
              alt=""
              aria-hidden
              className="absolute top-1/2 -right-10 w-24 h-44 rounded-xl object-cover opacity-40 blur-[1px] -translate-y-1/2 rotate-12 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.5 }}
            />
          </>
        )}

        {/* Inner screen */}
        <div className="absolute inset-2 rounded-[1.8rem] overflow-hidden bg-background border border-foreground/10">
          {/* Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-foreground/80 rounded-full z-20" />

          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={current}
              src={screenshots[current]}
              alt="App screenshot"
              className="absolute inset-0 w-full h-full object-cover"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              draggable={false}
            />
          </AnimatePresence>

          {/* Subtle screen reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-foreground/5 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Controls */}
      {screenshots.length > 1 && (
        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); paginate(-1); }}
            className="w-7 h-7 rounded-full bg-background/60 backdrop-blur border border-foreground/10 hover:border-accent/50 hover:bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-accent transition-all hover:scale-110"
            aria-label="Previous"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="flex gap-1.5">
            {screenshots.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDirection(idx > current ? 1 : -1);
                  setCurrent(idx);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === current
                    ? "w-6 h-1.5 bg-gradient-to-r from-accent to-primary"
                    : "w-1.5 h-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); paginate(1); }}
            className="w-7 h-7 rounded-full bg-background/60 backdrop-blur border border-foreground/10 hover:border-accent/50 hover:bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-accent transition-all hover:scale-110"
            aria-label="Next"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A selection of apps I've built and shipped.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group glass-card-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                      <Icon size={22} className="text-accent" />
                    </div>
                    <ExternalLink size={16} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>

                  {p.video ? (
                    <PhoneFrameVideo video={p.video} title={p.title} />
                  ) : (
                    <ScreenshotCarousel screenshots={p.screenshots} />
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary-light border border-primary/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 border-t border-glass-border pt-4">
                    {p.video && <ResponsiveVideoDialog video={p.video} title={p.title} />}
                    {p.links.map((link) => (
                      <Button key={link.label} asChild size="sm" variant="outline">
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                          <ExternalLink aria-hidden="true" />
                        </a>
                      </Button>
                    ))}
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

export default ProjectsSection;
