import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "ilyassaftyss5@gmail.com",
    href: "mailto:ilyassaftyss5@gmail.com",
    color: "text-primary",
    border: "hover:border-primary/40",
    bg: "hover:bg-primary/5",
    glow: "hover:shadow-[0_0_40px_hsl(var(--primary)/0.12)]",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+212 7 62 05 90 04",
    href: "tel:+212762059004",
    color: "text-secondary",
    border: "hover:border-secondary/40",
    bg: "hover:bg-secondary/5",
    glow: "hover:shadow-[0_0_40px_hsl(var(--secondary)/0.12)]",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/ilyass-aftyss",
    href: "https://linkedin.com/in/ilyass-aftyss",
    color: "text-blue-400",
    border: "hover:border-blue-400/40",
    bg: "hover:bg-blue-400/5",
    glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.1)]",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden border-t border-border/50">
      {/* Large ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_120%,hsl(var(--primary)/0.12),transparent)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">07. Contact</p>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Prêt à{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              collaborer ?
            </span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
            Je suis ouvert à de nouvelles opportunités en IA et Data Engineering — stage, projet ou simple échange. N'hésitez pas à me contacter.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {contacts.map(({ icon: Icon, label, value, href, color, border, bg, glow }, i) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative flex flex-col items-center p-8 rounded-2xl bg-card border border-border transition-all duration-300 ${border} ${bg} ${glow} overflow-hidden`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 ${color}`}>
                <Icon size={24} />
              </div>
              <h3 className="font-bold mb-2">{label}</h3>
              <p className={`text-sm text-center break-all ${color} font-mono`}>{value}</p>

              <ArrowUpRight
                size={16}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-60 transition-opacity text-muted-foreground"
              />

              {/* Shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shimmer pointer-events-none transition-opacity duration-500 rounded-2xl" />
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <a
            href="mailto:ilyassaftyss5@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_60px_hsl(var(--primary)/0.6)] hover:-translate-y-1"
          >
            <Mail size={20} />
            Envoyer un message
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground pt-8 border-t border-border/40 font-mono"
        >
          <p>© {new Date().getFullYear()} Ilyass Aftyss — Conçu & développé avec passion</p>
        </motion.div>
      </div>
    </section>
  );
}
