import { motion } from "framer-motion";
import { Brain, Database, Cloud, Code2, Layers, Cpu } from "lucide-react";
import { SiPython, SiOpenjdk, SiCplusplus, SiPytorch, SiTensorflow, SiScikitlearn, SiPandas, SiDocker, SiKubernetes, SiMongodb, SiMysql, SiGooglecloud } from "react-icons/si";

const categories = [
  {
    title: "IA & Deep Learning",
    icon: Brain,
    color: "text-violet-400",
    borderHover: "hover:border-violet-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]",
    skills: ["CNN", "RNN", "LSTM", "Transformers", "YOLOv8"],
    techs: [
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Scikit-Learn", icon: SiScikitlearn },
    ],
  },
  {
    title: "IA Générative",
    icon: Cpu,
    color: "text-cyan-400",
    borderHover: "hover:border-cyan-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.12)]",
    skills: ["Prompt Engineering", "RAG", "Embeddings", "Fine-tuning", "LangChain"],
    techs: [],
  },
  {
    title: "Data Engineering",
    icon: Database,
    color: "text-blue-400",
    borderHover: "hover:border-blue-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.12)]",
    skills: ["Pipelines ETL/ELT", "Modélisation", "Spark (PySpark)"],
    techs: [
      { name: "SQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Pandas", icon: SiPandas },
    ],
  },
  {
    title: "Machine Learning",
    icon: Layers,
    color: "text-emerald-400",
    borderHover: "hover:border-emerald-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.12)]",
    skills: ["Random Forest", "XGBoost", "SVM", "Clustering", "Modélisation Prédictive"],
    techs: [
      { name: "Scikit-Learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
    ],
  },
  {
    title: "MLOps & Cloud",
    icon: Cloud,
    color: "text-orange-400",
    borderHover: "hover:border-orange-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(251,146,60,0.12)]",
    skills: ["Déploiement de modèles", "Kubernetes (Bases)", "AWS / Azure / GCP", "Power BI"],
    techs: [
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "GCP", icon: SiGooglecloud },
    ],
  },
  {
    title: "Langages & Outils",
    icon: Code2,
    color: "text-pink-400",
    borderHover: "hover:border-pink-500/40",
    glow: "hover:shadow-[0_0_30px_rgba(244,114,182,0.12)]",
    skills: ["Python", "Java", "C++", "Git", "SQL"],
    techs: [
      { name: "Python", icon: SiPython },
      { name: "Java (OpenJDK)", icon: SiOpenjdk },
      { name: "C++", icon: SiCplusplus },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/15 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-3">04. Arsenal technique</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5 flex items-center gap-3">
            <Code2 className="text-primary" size={36} />
            Compétences Techniques
          </h2>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {categories.map(({ title, icon: Icon, color, borderHover, glow, skills, techs }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className={`group p-6 rounded-2xl bg-card border border-border transition-all duration-300 ${borderHover} ${glow} relative overflow-hidden`}
            >
              {/* Background glow sweep on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 shimmer pointer-events-none transition-opacity duration-500" />

              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/3 to-transparent rounded-bl-full" />

              <div className="relative">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl bg-muted/70 ${color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-sm leading-tight">{title}</h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-2.5 py-1 bg-muted/50 border border-white/5 rounded-md text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Tech icons */}
                {techs.length > 0 && (
                  <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                    {techs.map(({ name, icon: TechIcon }) => (
                      <div key={name} className="group/t relative flex flex-col items-center">
                        <TechIcon
                          size={22}
                          className={`text-muted-foreground group-hover/t:${color} transition-colors duration-200`}
                        />
                        <span className="absolute -bottom-7 opacity-0 group-hover/t:opacity-100 transition-opacity text-[10px] whitespace-nowrap bg-popover px-2 py-0.5 rounded border border-border font-mono shadow-md">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
