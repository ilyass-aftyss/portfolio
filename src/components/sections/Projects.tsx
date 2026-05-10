import { motion } from "framer-motion";
import { ExternalLink, Eye, Shield, TrendingUp, Flame, Globe } from "lucide-react";

const projects = [
  {
    title: "Système de Sécurité Smart Home",
    category: "IA & Computer Vision",
    date: "Nov 2025 – Déc 2025",
    description: "Système intelligent de détection d'intrusion basé sur la vision par ordinateur. Pipeline YOLOv8 + DeepSort pour le suivi et l'analyse des activités suspectes en temps réel.",
    stack: ["Python", "YOLOv8", "DeepSort", "LSTM", "OpenCV", "NumPy"],
    image: "/images/project1.png",
    accent: "from-violet-600 to-indigo-600",
    accentBorder: "hover:border-violet-500/40",
    accentShadow: "hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]",
    accentText: "text-violet-400",
    accentBg: "bg-violet-500/10",
    Icon: Shield,
  },
  {
    title: "Prédiction de Tendances US100",
    category: "FinTech & IA",
    date: "Nov 2024 – Déc 2025",
    description: "Analyse prédictive avancée pour anticiper les tendances du NASDAQ (US100). Modèle hybride combinant indicateurs techniques et analyse de sentiment NLP.",
    stack: ["Java", "OpenNLP", "SVM", "Random Forest", "JSoup", "RSI", "MACD"],
    image: "/images/project2.png",
    accent: "from-cyan-500 to-teal-600",
    accentBorder: "hover:border-cyan-500/40",
    accentShadow: "hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]",
    accentText: "text-cyan-400",
    accentBg: "bg-cyan-500/10",
    Icon: TrendingUp,
  },
  {
    title: "AI Wildfire Early Detection",
    category: "IA & Environnement",
    date: "Jan 2026 – Mar 2026",
    description: "Système IA complet pour détecter la fumée et prédire les risques d'incendie de forêt à partir de données environnementales. Dashboard interactif de monitoring en temps réel.",
    stack: ["Python", "OpenCV", "Scikit-learn", "Pandas", "Matplotlib", "Streamlit"],
    image: "/images/project3.png",
    accent: "from-orange-500 to-red-600",
    accentBorder: "hover:border-orange-500/40",
    accentShadow: "hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]",
    accentText: "text-orange-400",
    accentBg: "bg-orange-500/10",
    Icon: Flame,
  },
  {
    title: "Plateforme Clubs EIC & CRIS",
    category: "Full-Stack Web",
    date: "Juil 2025 – Août 2025",
    description: "Application web robuste pour la gestion centralisée des clubs étudiants — événements, membres, annonces. Architecture backend MVC sécurisée avec Laravel.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML/CSS", "Git"],
    image: "/images/project4.png",
    accent: "from-blue-500 to-indigo-600",
    accentBorder: "hover:border-blue-500/40",
    accentShadow: "hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]",
    accentText: "text-blue-400",
    accentBg: "bg-blue-500/10",
    Icon: Globe,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative">
      {/* subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-3">03. Réalisations</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5">
            Projets Phares
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project, index) => {
            const { Icon } = project;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group rounded-2xl bg-card border border-border overflow-hidden transition-all duration-400 ${project.accentBorder} ${project.accentShadow} relative flex flex-col`}
              >
                {/* Image area */}
                <div className="relative h-52 overflow-hidden bg-muted/30 shrink-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-25 z-10`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent z-20" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 z-30">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${project.accentBg} ${project.accentText} border-current/20 backdrop-blur-md`}>
                      <Icon size={11} />
                      {project.category}
                    </span>
                  </div>
                  {/* Date */}
                  <div className="absolute top-4 right-4 z-30">
                    <span className="px-3 py-1 text-xs font-mono text-muted-foreground bg-background/70 backdrop-blur-md rounded-full border border-white/10">
                      {project.date}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <h3 className={`text-xl font-bold leading-snug group-hover:${project.accentText} transition-colors`}>
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 bg-muted/60 rounded-md text-muted-foreground border border-white/5 hover:border-white/15 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Shimmer sweep on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shimmer pointer-events-none transition-opacity duration-500 rounded-2xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
