import { useInView } from 'react-intersection-observer';
import { MapPin, GraduationCap, Award, Rocket, Brain } from 'lucide-react';

const highlights = [
  { icon: GraduationCap, label: 'AI Student', desc: 'Islamia University of Bahawalpur' },
  { icon: Award, label: 'NCEAC–HEC Certified', desc: 'Generative AI Application Development' },
  { icon: Rocket, label: 'Deployed on HF Spaces', desc: 'Real-world AI applications live' },
  { icon: MapPin, label: 'Bahawalpur, Pakistan', desc: 'Open to remote opportunities' },
];

const expertise = [
  'LLM Conversational Agents',
  'RAG Systems & Vector DBs',
  'Computer Vision (YOLO/OpenCV)',
  'ML Forecasting & Regression',
  'Full-Stack Development',
  'AI API Integration',
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" ref={ref} className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-label">01 / About</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Photo + highlights */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            {/* Profile card */}
            <div className="relative mb-8">
              <div className="relative w-64 h-64 mx-auto lg:mx-0">
                {/* Rotating border */}
                <div
                  className="absolute inset-0 rounded-2xl animated-border border-2"
                  style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(59,130,246,0.1))' }}
                />
                {/* Glow */}
                <div className="absolute -inset-4 rounded-3xl opacity-20"
                  style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
                />
                {/* Avatar */}
                <div className="relative w-full h-full rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-[#0a1628] to-[#050b18] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <Brain size={88} className="relative text-cyan-400/80" strokeWidth={1.2} />
                </div>
                {/* Status badge */}
                <div className="absolute -bottom-4 -right-4 glass border border-cyan-500/40 rounded-xl px-3 py-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 pulse-glow" />
                  <span className="text-xs text-slate-300 font-medium">Open to Work</span>
                </div>
              </div>
            </div>

            {/* Highlight grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="glass card-hover border border-white/5 rounded-xl p-4"
                >
                  <Icon size={18} className="text-cyan-400 mb-2" />
                  <div className="text-sm font-semibold text-white">{label}</div>
                  <div className="text-xs text-slate-500 mt-0.5 leading-snug">{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Text content */}
          <div className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I'm <span className="text-white font-semibold">Muhammad Umar Farooq</span>, an
              AI Application Developer and current AI student at the{' '}
              <span className="text-cyan-400 font-medium">Islamia University of Bahawalpur</span>.
              I specialize in building real-world AI-powered applications that solve meaningful problems.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              Certified by <span className="text-white font-medium">NCEAC, HEC & UETIANS</span> in
              Generative AI Application Development, I have hands-on expertise in building LLM
              conversational agents, RAG systems, computer vision pipelines, and ML forecasting
              models — deployed live on{' '}
              <span className="text-cyan-400 font-medium">Hugging Face Spaces</span>.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              My passion lies at the intersection of cutting-edge AI research and practical
              software engineering — turning complex models into polished, user-facing products
              that actually work in the real world.
            </p>

            {/* Expertise tags */}
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">Areas of Expertise</p>
              <div className="flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="skill-tag text-sm px-3 py-1.5 rounded-lg border border-white/10 text-slate-400 bg-white/3"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume CTA */}
            <div className="mt-8 flex gap-4">
              <a
                href="#contact"
                className="btn-primary px-6 py-3 rounded-xl text-white font-semibold text-sm"
              >
                Let's Connect
              </a>
              <a
                href="https://huggingface.co/UMAR798"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2"
              >
                <span>🤗</span> Hugging Face
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
