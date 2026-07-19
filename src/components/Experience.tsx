import { useInView } from 'react-intersection-observer';
import { TrendingUp, Bug, Code2, Calendar, MapPin, Cpu } from 'lucide-react';

const experiences = [
  {
    role: 'Artificial Intelligence Engineer',
    company: 'FlyRank AI',
    period: 'June 2026 – Present',
    location: 'Pakistan · Remote',
    type: 'Internship',
    color: 'from-purple-500 to-violet-600',
    icon: Cpu,
    achievements: [
      {
        icon: TrendingUp,
        text: 'Building responsive, interactive AI-powered web applications by integrating frontend technologies with machine learning and generative AI tools',
        metric: 'AI Frontend',
      },
      {
        icon: TrendingUp,
        text: 'Designing user-friendly interfaces focused on making AI capabilities accessible and impactful for end users',
        metric: 'UX-Focused',
      },
      {
        icon: Bug,
        text: 'Strengthening API integration and problem-solving skills while contributing to AI-driven product development',
        metric: 'API Integration',
      },
    ],
    tech: ['Frontend Development', 'React', 'API Integration', 'Generative AI Tools', 'Problem Solving'],
  },
  {
    role: 'Web Developer',
    company: 'Red Star',
    period: 'July 2025 – September 2025',
    location: 'Pakistan',
    type: 'Internship',
    color: 'from-cyan-500 to-blue-600',
    icon: Code2,
    achievements: [
      {
        icon: TrendingUp,
        text: 'Built and shipped 2 full-stack web applications using HTML, CSS, JavaScript, and React',
        metric: '2 Apps',
      },
      {
        icon: TrendingUp,
        text: 'Improved API integration reliability through robust error handling and optimized data flows',
        metric: '+40%',
      },
      {
        icon: Bug,
        text: 'Reduced bug resolution time by implementing structured code review checkpoints and testing protocols',
        metric: '-25%',
      },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'REST APIs', 'Git'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="experience" ref={ref} className="py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
      />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label">02 / Experience</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent" />

          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <div
                key={exp.company}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 transition-all duration-700 delay-${idx * 100 + 200} ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/30">
                  <Icon size={20} className="text-white" />
                </div>

                {/* Content — offset to right of timeline */}
                <div className="ml-20 md:ml-0 md:w-full">
                  <div className="glass card-hover border border-white/8 rounded-2xl p-8 relative overflow-hidden">
                    {/* Gradient accent */}
                    <div
                      className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${exp.color} rounded-l-2xl`}
                    />

                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pl-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                            {exp.type}
                          </span>
                        </div>
                        <div className="text-lg font-semibold gradient-text-alt">{exp.company}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-4 pl-4 mb-6">
                      {exp.achievements.map((ach, i) => {
                          return (
                            <div key={i} className="flex items-start gap-4">
                              <div className="flex-shrink-0 w-16 h-8 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center">
                                <span className="text-xs font-bold font-mono text-cyan-400">{ach.metric}</span>
                              </div>
                              <p className="text-slate-400 text-sm leading-relaxed pt-1">{ach.text}</p>
                            </div>
                          );
                      })}
                    </div>

                    {/* Tech stack */}
                    <div className="pl-4">
                      <p className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-3">Tech Used</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="skill-tag text-xs px-3 py-1 rounded-lg border border-white/10 text-slate-400 bg-white/3"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* "More to come" indicator */}
          <div className={`relative flex items-center gap-4 pl-0 md:pl-0 transition-all duration-700 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-dashed border-cyan-500/40 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyan-500/30 pulse-glow" />
            </div>
            <div className="ml-20 md:ml-auto md:w-full">
              <p className="text-slate-600 text-sm font-mono italic pl-4 md:pl-0">
                // More experiences being added...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
