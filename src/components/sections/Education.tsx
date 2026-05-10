import { motion } from "framer-motion";
import { GraduationCap, HeartHandshake, Star, Users } from "lucide-react";

const eduItems = [
  {
    degree: "Diplôme d'Ingénieur d'État en Informatique",
    school: "ENSA Kénitra",
    period: "Sept 2022 – Juin 2027",
    detail: "Filière : Ingénierie des Données et Systèmes Intelligents (IA, Big Data)",
    active: true,
    badge: null,
  },
  {
    degree: "Baccalauréat en Sciences Physiques (BIOF)",
    school: "Lycée — Salé, Maroc",
    period: "Sept 2021 – Juil 2022",
    detail: null,
    active: false,
    badge: "Mention Très Bien",
  },
];

const volunteerItems = [
  {
    title: "Pôle Développement & Formateur",
    org: "Club EIC — ENSA Kénitra",
    period: "Sept 2025 – Présent",
    desc: "Animation d'ateliers techniques sur la Data Science, l'IA et le Développement Backend pour les élèves-ingénieurs.",
    Icon: Users,
  },
  {
    title: "Membre Actif",
    org: "Bureau des Sports (BDS) — ENSA Kénitra",
    period: "Sept 2025 – Présent",
    desc: "Co-organisation de tournois sportifs et événements de team-building pour renforcer la cohésion étudiante.",
    Icon: HeartHandshake,
  },
];

export function Education() {
  return (
    <section id="education" className="py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-3">05. Parcours académique</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5 flex items-center gap-3">
            <GraduationCap className="text-primary" size={36} />
            Formation & Bénévolat
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-bold text-muted-foreground uppercase tracking-widest font-mono mb-8 text-sm"
            >
              Diplômes
            </motion.h3>

            <div className="relative border-l-2 border-primary/20 pl-8 space-y-10">
              {eduItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.15 }}
                  className="relative"
                >
                  {/* Dot */}
                  <div className={`absolute -left-[2.75rem] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-background ${item.active ? "bg-primary shadow-[0_0_16px_hsl(var(--primary)/0.7)]" : "bg-muted-foreground/50"}`} />

                  <div className={`p-6 rounded-2xl border transition-all duration-300 ${item.active ? "bg-primary/5 border-primary/25 hover:border-primary/40" : "bg-card border-border hover:border-border/80"}`}>
                    <h4 className="font-bold text-base leading-snug mb-1">{item.degree}</h4>
                    <p className={`font-semibold text-sm mb-1 ${item.active ? "text-primary" : "text-muted-foreground"}`}>{item.school}</p>
                    <p className="text-xs font-mono text-muted-foreground mb-3">{item.period}</p>
                    {item.detail && <p className="text-sm text-muted-foreground">{item.detail}</p>}
                    {item.badge && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/25 rounded-full text-amber-400 text-xs font-semibold mt-2">
                        <Star size={11} fill="currentColor" />
                        {item.badge}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Volunteer */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-sm font-bold text-muted-foreground uppercase tracking-widest font-mono mb-8"
            >
              Bénévolat
            </motion.h3>

            <div className="space-y-5">
              {volunteerItems.map(({ title, org, period, desc, Icon }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.15 }}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-secondary/30 hover:shadow-[0_0_30px_hsl(var(--secondary)/0.07)] transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary shrink-0 group-hover:scale-110 transition-transform">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm mb-0.5">{title}</h4>
                      <p className="text-secondary text-xs font-semibold mb-2">{org}</p>
                      <p className="text-xs font-mono text-muted-foreground mb-3">{period}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Languages card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Langues</h4>
                <div className="space-y-3">
                  {[
                    { lang: "Arabe", level: "Natif", pct: 100, color: "bg-primary" },
                    { lang: "Français", level: "Bilingue", pct: 95, color: "bg-secondary" },
                    { lang: "Anglais", level: "Intermédiaire", pct: 55, color: "bg-muted-foreground" },
                  ].map(({ lang, level, pct, color }) => (
                    <div key={lang}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium">{lang}</span>
                        <span className="text-muted-foreground text-xs">{level}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                          className={`h-full rounded-full ${color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
