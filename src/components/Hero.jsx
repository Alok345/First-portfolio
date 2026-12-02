import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Sparkles, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-indigo-500/20 rounded-full blur-[128px] animate-pulse-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-cyan-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{personalInfo.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient">{personalInfo.name}</span>
              <br />
              <span className="text-slate-300 text-3xl sm:text-4xl lg:text-5xl font-semibold">
                {personalInfo.role}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold text-sm sm:text-base shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card text-slate-200 font-medium text-sm sm:text-base hover:bg-white/10 hover:text-white transition-colors"
              >
                Get in Touch
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 flex items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Code / Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl glass-card p-6 sm:p-7 overflow-hidden animate-float">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">developer.config.js</span>
              </div>

              <pre className="font-mono text-xs sm:text-sm leading-relaxed text-slate-300 overflow-x-auto">
                <code>
                  <span className="text-indigo-400">const</span>{' '}
                  <span className="text-cyan-300">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-emerald-400">&quot;{personalInfo.name}&quot;</span>,{'\n'}
                  {'  '}handle: <span className="text-emerald-400">&quot;@{personalInfo.handle}&quot;</span>,{'\n'}
                  {'  '}focus: [<span className="text-emerald-400">&quot;React&quot;</span>, <span className="text-emerald-400">&quot;Node.js&quot;</span>, <span className="text-emerald-400">&quot;UI&quot;</span>],{'\n'}
                  {'  '}cleanCode: <span className="text-amber-300">true</span>,{'\n'}
                  {'  '}coffeeLevel: <span className="text-amber-300">100</span>{'\n'}
                  {'};'}
                </code>
              </pre>

              {/* Stats Row */}
              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-3 text-center">
                {personalInfo.stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
                    <div className="font-display font-bold text-lg sm:text-xl text-white">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="hidden sm:flex flex-col items-center gap-1 mt-12 text-slate-500 hover:text-cyan-400 transition-colors w-fit mx-auto"
        >
          <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
