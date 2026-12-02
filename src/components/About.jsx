import { motion } from 'framer-motion';
import { Code2, Server, Wrench, Briefcase } from 'lucide-react';
import { personalInfo, skillCategories, experiences } from '../data/portfolio';

const categoryIcons = {
  Frontend: Code2,
  'Backend & APIs': Server,
  'Tools & Cloud': Wrench,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            01. About Me
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Engineering with <span className="text-gradient">Precision &amp; Craft</span>
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            {personalInfo.bio}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.title] || Code2;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 hover:border-cyan-400/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-400 mb-5">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-400">
              <Briefcase className="w-5 h-5" />
            </span>
            <h3 className="font-display font-semibold text-xl text-white">
              Experience &amp; Journey
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="relative pl-5 border-l-2 border-indigo-500/40"
              >
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-dark-950" />
                <span className="font-mono text-xs text-cyan-400">{exp.period}</span>
                <h4 className="font-display font-semibold text-lg text-white mt-1">
                  {exp.title}
                </h4>
                <p className="text-xs font-medium text-indigo-300 mb-2">
                  {exp.organization}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
