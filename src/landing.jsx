import { motion as Motion } from "framer-motion";
import { hero, profile } from "./data/site";
import WhatsAppLink from "./components/WhatsAppLink";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="home" className="mesh relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div id="hero" className="sr-only">Hero</div>
      <div className="section-shell grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm text-emerald-300 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              {!reduced ? (
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
              ) : null}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-cyan-200/90 max-w-xl leading-snug">
            {profile.headline}
          </p>
          <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="px-5 py-3 rounded-full bg-blue-500 text-slate-900 font-semibold hover:bg-red-400 transition-colors"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-3 rounded-full border border-white/15 text-white font-semibold hover:border-cyan-300/50 hover:text-cyan-200 transition-colors"
            >
              Let&apos;s Connect
            </a>
            <WhatsAppLink className="px-5 py-3 rounded-full bg-[#25d366] text-slate-950 font-semibold hover:brightness-110 transition">
              WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        <Motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-indigo-500/10 to-transparent blur-2xl" aria-hidden="true" />
          <img
            src={profile.image}
            alt={profile.imageAlt}
            width={640}
            height={800}
            fetchPriority="high"
            className="relative w-full aspect-[4/5] object-cover rounded-[1.5rem] border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
          />
        </Motion.div>
      </div>
    </section>
  );
}
