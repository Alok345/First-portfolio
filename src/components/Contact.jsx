import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="glass-card rounded-2xl p-6 sm:p-10"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Have a <span className="text-gradient">project in mind?</span>
          </h2>
          <p className="mt-4 max-w-2xl text-slate-400">
            I can help with PHP and MySQL fixes, REST API integrations, and admin dashboards.
            Share what you need to change and your target timeline on LinkedIn.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:opacity-90"
            >
              <Linkedin className="h-4 w-4" />
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              View GitHub
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4" />
            {personalInfo.location} · Remote projects
          </p>
        </motion.div>
      </div>
    </section>
  );
}
