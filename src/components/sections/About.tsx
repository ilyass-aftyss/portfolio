import { motion } from "framer-motion";
import { BrainCircuit, Database, Cpu, Code2 } from "lucide-react";

const pillars = [
  {
    icon: BrainCircuit,
    color: "text-primary",
    borderHover: "hover:border-primary/40",
    bg: "group-hover:bg-primary/5",
    glow: "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)]",
    title: "Intelligence Artificielle",
    desc: "LLMs, Computer Vision, Modélisation Prédictive, YOLOv8",
  },
  {
    icon: Database,
    color: "text-secondary",
    borderHover: "hover:border-secondary/40",
    bg: "group-hover:bg-secondary/5",
    glow: "group-hover:shadow-[0_0_30px_hsl(var(--secondary)/0.1)]",
    title: "Data Engineering",
    desc: "Pipelines ETL/ELT, Big Data, Spark, Architectures Scalables",
  },
  {
    icon: Cpu,
    color: "text-violet-400",
    borderHover: "hover:border-violet-400/40",
    bg: "group-hover:bg-violet-400/5",
    glow: "group-hover:shadow-[0_0_30px_rgba(167,139,250,0.1)]",
    title: "MLOps & Cloud",
    desc: "Déploiement de modèles, Docker, Kubernetes, AWS/Azure/GCP",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export function About() {
  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-3">01. Profil</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5 flex items-center gap-3">
            <Code2 className="text-primary" size={36} />
            À propos de moi
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Futur ingénieur spécialisé en{" "}
              <span className="text-primary font-semibold">Intelligence Artificielle</span> et{" "}
              <span className="text-secondary font-semibold">Data Engineering</span>. Passionné par la conception de pipelines de données scalables, l'entraînement de modèles de Machine Learning complexes et l'exploitation des grands modèles de langage (LLMs) pour résoudre des problèmes concrets.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Maîtrise des écosystèmes IA basés sur Python, des technologies Big Data et des pratiques MLOps. Mon objectif : transformer les données brutes en intelligence actionnable.
            </p>

            {/* Language pills */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                { lang: "Arabe", level: "Natif", color: "text-primary border-primary/30 bg-primary/5" },
                { lang: "Français", level: "Bilingue", color: "text-secondary border-secondary/30 bg-secondary/5" },
                { lang: "Anglais", level: "Intermédiaire", color: "text-muted-foreground border-border bg-muted/30" },
              ].map(({ lang, level, color }) => (
                <div key={lang} className={`px-4 py-2 rounded-full border text-sm font-medium flex gap-2 items-center ${color}`}>
                  <span className="font-semibold">{lang}</span>
                  <span className="opacity-70 text-xs">— {level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pillar cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {pillars.map(({ icon: Icon, color, borderHover, bg, glow, title, desc }) => (
              <motion.div
                key={title}
                variants={itemVariants}
                className={`group p-5 rounded-2xl bg-card border border-border transition-all duration-300 ${borderHover} ${glow} relative overflow-hidden cursor-default`}
              >
                <div className={`absolute inset-0 rounded-2xl transition-colors duration-300 ${bg}`} />
                <div className="relative flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl bg-muted/60 ${color} shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1">{title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
