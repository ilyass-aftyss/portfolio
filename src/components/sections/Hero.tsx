import { motion } from "framer-motion";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import profileImg from "@/assets/ilyass-profile.png";


export function Hero() {
  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Deep background glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col gap-7"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary w-fit"
          >
            <Sparkles size={14} />
            <span className="text-xs font-mono tracking-widest uppercase">Disponible pour des opportunités</span>
          </motion.div>

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-6xl md:text-8xl font-black tracking-tight leading-none"
            >
              Ilyass
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="text-6xl md:text-8xl font-black tracking-tight leading-none"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-400 to-secondary">
                Aftyss
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground font-light max-w-md leading-relaxed"
          >
            Ingénieur en <strong className="text-foreground font-semibold">Intelligence Artificielle</strong> & <strong className="text-foreground font-semibold">Data Engineering</strong> — je construis des systèmes intelligents qui transforment les données en décisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-sm text-muted-foreground"
          >
            <MapPin size={15} className="text-secondary shrink-0" />
            <span>Salé, Maroc</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>ENSA Kénitra</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-primary">21 ans</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-[0_0_30px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_50px_hsl(var(--primary)/0.6)] hover:-translate-y-0.5"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-xl bg-card border border-border hover:border-primary/40 hover:bg-primary/5 transition-all font-semibold hover:-translate-y-0.5"
            >
              Me contacter
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex gap-8 pt-2 border-t border-border/50"
          >
            {[
              { value: "4+", label: "Projets IA" },
              { value: "2025", label: "Stage ONP" },
              { value: "2027", label: "Diplôme" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-mono">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Real Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 via-secondary/20 to-transparent blur-3xl scale-110" />

          {/* Rotating dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-primary/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-secondary/15"
          />

          {/* Photo container */}
          <div className="relative w-[340px] h-[420px] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_80px_hsl(var(--primary)/0.2)] bg-gradient-to-b from-card to-background">
            {/* Gradient overlay on top */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-transparent z-10 pointer-events-none" />

            <img
              src={profileImg}
              alt="Ilyass Aftyss"
              className="w-full h-full object-cover object-top scale-105"
            />

            {/* Status badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute top-5 left-5 z-20 flex items-center gap-2 px-3 py-1.5 bg-background/80 backdrop-blur-md border border-white/10 rounded-lg font-mono text-xs text-primary"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Disponible
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="absolute bottom-5 right-5 z-20 px-3 py-1.5 bg-background/80 backdrop-blur-md border border-white/10 rounded-lg font-mono text-xs text-secondary"
            >
              IA & Data Eng.
            </motion.div>
          </div>

          {/* Floating skill chips */}
          {[
            { label: "Python", x: "-translate-x-full -translate-y-8", delay: 1.5 },
            { label: "PyTorch", x: "translate-x-full translate-y-8", delay: 1.7 },
            { label: "LLMs", x: "-translate-x-full translate-y-24", delay: 1.9 },
          ].map((chip) => (
            <motion.div
              key={chip.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: chip.delay, type: "spring", stiffness: 200 }}
              className={`absolute ${chip.x} px-3 py-1.5 bg-card/90 backdrop-blur-sm border border-border rounded-full text-xs font-mono font-medium shadow-lg`}
            >
              {chip.label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
