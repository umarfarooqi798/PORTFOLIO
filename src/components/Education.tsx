import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Star, BookOpen } from 'lucide-react';

const education = [
  {
    type: 'degree',
    icon: GraduationCap,
    title: 'BS in Artificial Intelligence',
    institution: 'The Islamia University of Bahawalpur',
    period: '2023 – Ongoing',
    location: 'Bahawalpur, Pakistan',
    description:
      'Pursuing a Bachelor degree in Artificial Intelligence with coursework spanning machine learning, deep learning, computer vision, NLP, and software engineering fundamentals.',
    tags: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Data Structures'],
    color: 'from-cyan-500 to-blue-600',
    accentColor: 'border-cyan-500/30',
    status: 'In Progress',
    statusColor: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  },
];

const certifications = [
  {
    icon: Award,
    title: 'Generative AI Application Developer',
    issuer: 'NCEAC × HEC × UETIANS',
    year: '2026',
    award: 'Promising Performer Award',
    description:
      'Comprehensive certification covering Generative AI application development including LLMs, prompt engineering, RAG systems, and AI agent design.',
    badge: '🏆',
    color: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-500/20',
    glowColor: 'rgba(245,158,11,0.06)',
  },
];

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="education" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(ellipse, #06b6d4 0%, transparent 70%)' }}
      />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="section-label">05 / Education</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        {/* Education */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={18} className="text-cyan-400" />
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest">Academic</h3>
          </div>
          {education.map((edu) => {
            const Icon = edu.icon;
            return (
              <div
                key={edu.title}
                className={`glass border ${edu.accentColor} rounded-2xl p-8 relative overflow-hidden card-hover transition-all duration-700 delay-200 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
                {/* Gradient top border */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${edu.color}`} />

                <div className="flex flex-wrap items-start justify-between gap-6">
                  {/* Left */}
                  <div className="flex items-start gap-5">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h4 className="text-xl font-bold text-white">{edu.title}</h4>
                        <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${edu.statusColor}`}>
                          {edu.status}
                        </span>
                      </div>
                      <div className="text-cyan-400 font-semibold mb-1">{edu.institution}</div>
                      <div className="text-slate-500 text-sm">{edu.location} · {edu.period}</div>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="text-right hidden md:block">
                    <div className="text-4xl font-black text-white/5 font-mono">AI</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mt-5 mb-4">{edu.description}</p>

                {/* Coursework tags */}
                <div className="flex flex-wrap gap-2">
                  {edu.tags.map((tag) => (
                    <span
                      key={tag}
                      className="skill-tag text-xs px-3 py-1 rounded-lg border border-white/10 text-slate-400 bg-white/3"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award size={18} className="text-amber-400" />
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest">Certifications & Awards</h3>
          </div>

          {certifications.map((cert) => {
            return (
              <div
                key={cert.title}
                className={`glass border ${cert.borderColor} rounded-2xl p-8 relative overflow-hidden card-hover transition-all duration-700 delay-400 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ background: `linear-gradient(135deg, ${cert.glowColor} 0%, rgba(255,255,255,0.01) 100%)` }}
              >
                {/* Gradient top border */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${cert.color}`} />

                <div className="flex flex-wrap items-start justify-between gap-6">
                  {/* Left */}
                  <div className="flex items-start gap-5">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center flex-shrink-0 shadow-lg text-2xl`}
                    >
                      {cert.badge}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{cert.title}</h4>
                      <div className="text-amber-400 font-semibold mb-1">{cert.issuer}</div>
                      <div className="text-slate-500 text-sm">Issued {cert.year}</div>
                    </div>
                  </div>

                  {/* Award badge */}
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="text-amber-300 font-semibold text-sm">{cert.award}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mt-5">{cert.description}</p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {['LLMs', 'Prompt Engineering', 'RAG', 'AI Agents', 'GenAI'].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-lg border border-amber-500/20 text-amber-500/70 bg-amber-500/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
