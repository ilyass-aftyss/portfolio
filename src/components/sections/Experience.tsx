import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, Building2 } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative overflow-hidden">
      {/* Section bg strip */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-secondary tracking-[0.2em] uppercase mb-3">02. Parcours</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5 flex items-center gap-3">
            <Briefcase className="text-secondary" size={36} />
            Expérience Professionnelle
          </h2>
          <div className="w-12 h-[3px] rounded-full bg-gradient-to-r from-secondary to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-secondary/60 via-border to-transparent" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="relative pl-16"
          >
            {/* Timeline dot */}
            <div className="absolute left-4 top-8 w-5 h-5 rounded-full bg-secondary shadow-[0_0_20px_hsl(var(--secondary)/0.6)] -translate-x-1/2 ring-4 ring-background z-10" />

            <div className="p-8 rounded-2xl bg-card border border-border hover:border-secondary/30 transition-all duration-300 hover:shadow-[0_0_40px_hsl(var(--secondary)/0.08)] relative group overflow-hidden">
              {/* Corner glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/5 rounded-bl-full -z-0 group-hover:scale-125 transition-transform duration-500" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-tr-full -z-0" />

              <div className="relative">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Stagiaire Data & Développement Logiciel</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Building2 size={14} className="text-primary shrink-0" />
                      <span className="text-primary font-semibold text-sm">Office National des Pêches (ONP)</span>
                      <span className="text-muted-foreground text-sm">• Casablanca</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-secondary bg-secondary/10 border border-secondary/20 px-3 py-1.5 rounded-full w-fit shrink-0 font-mono">
                    <Calendar size={13} />
                    <span>Juil – Août 2025</span>
                  </div>
                </div>

                {/* Achievements */}
                <ul className="space-y-3.5">
                  {[
                    {
                      strong: "Automatisation des données",
                      text: "Développement d'un système de gestion des stocks remplaçant les flux manuels, automatisant la saisie et le suivi.",
                    },
                    {
                      strong: "Ingénierie Backend",
                      text: "Architecture backend robuste avec Python et MySQL — haute intégrité des données et performances en temps réel.",
                    },
                    {
                      strong: "Optimisation",
                      text: "Optimisation des schémas de base de données et implémentation de visualisations pour le suivi des ressources.",
                    },
                  ].map(({ strong, text }, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <ChevronRight size={16} className="text-secondary shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground font-semibold">{strong} — </strong>
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Stack used */}
                <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-border/50">
                  {["Python", "MySQL", "Data Engineering", "Backend"].map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-1 bg-muted/60 border border-white/5 rounded-md text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
