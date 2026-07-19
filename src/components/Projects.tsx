import { useInView } from 'react-intersection-observer';
import { ExternalLink, Bot, TrendingUp, Eye, Languages } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Finance Advisor',
    icon: Bot,
    emoji: '💰',
    description:
      'Conversational AI system providing personalized financial advice using advanced LLM reasoning. Achieves sub-3 second response times with 85%+ user satisfaction through context-aware dialogue management.',
    tags: ['Python', 'LangChain', 'OpenAI API', 'Flask', 'RAG'],
    metrics: ['<3s Response', '85% Satisfaction', 'RAG-Powered'],
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/20 hover:border-cyan-400/50',
    glowColor: 'rgba(6,182,212,0.08)',
    demoUrl: 'https://huggingface.co/UMAR798',
    featured: true,
  },
  {
    id: 2,
    title: 'StockSense',
    icon: TrendingUp,
    emoji: '📈',
    description:
      'ML-powered stock price forecasting system with an interactive dashboard. Predicts price trends up to 90 days ahead using ensemble machine learning and presents results via beautifully crafted Plotly visualizations.',
    tags: ['Python', 'scikit-learn', 'Plotly', 'Gradio', 'Pandas'],
    metrics: ['90-Day Forecast', 'Interactive Dashboard', 'ML Ensemble'],
    color: 'from-green-500 to-emerald-600',
    borderColor: 'border-emerald-500/20 hover:border-emerald-400/50',
    glowColor: 'rgba(16,185,129,0.08)',
    demoUrl: 'https://huggingface.co/UMAR798',
    featured: true,
  },
  {
    id: 3,
    title: 'AI Object Detection & Tracking',
    icon: Eye,
    emoji: '👁️',
    description:
      'Real-time object detection and tracking system powered by YOLO and PyTorch. Processes live video streams with high accuracy, deployed as an interactive Streamlit application for easy accessibility.',
    tags: ['YOLO', 'OpenCV', 'PyTorch', 'Streamlit', 'Computer Vision'],
    metrics: ['Real-time', 'Multi-class Detection', 'Live Tracking'],
    color: 'from-purple-500 to-violet-600',
    borderColor: 'border-purple-500/20 hover:border-purple-400/50',
    glowColor: 'rgba(139,92,246,0.08)',
    demoUrl: 'https://huggingface.co/UMAR798',
    featured: false,
  },
  {
    id: 4,
    title: 'AI Language Translator',
    icon: Languages,
    emoji: '🌐',
    description:
      'Multilingual translation app powered by Hugging Face Transformers. Supports dozens of language pairs with high translation fidelity, wrapped in a clean HTML/CSS/JS frontend for universal accessibility.',
    tags: ['Hugging Face', 'Transformers', 'HTML', 'CSS', 'JavaScript'],
    metrics: ['Multi-language', 'HF Transformers', 'Web-based'],
    color: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-500/20 hover:border-orange-400/50',
    glowColor: 'rgba(249,115,22,0.08)',
    demoUrl: 'https://huggingface.co/UMAR798',
    featured: false,
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const Icon = project.icon;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div
        className={`group relative glass border ${project.borderColor} rounded-2xl p-6 h-full flex flex-col card-hover overflow-hidden transition-all duration-300`}
        style={{ background: `linear-gradient(135deg, ${project.glowColor} 0%, rgba(255,255,255,0.01) 100%)` }}
      >
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="text-xs font-mono px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              ✦ Featured
            </span>
          </div>
        )}

        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon size={22} className="text-white" />
          </div>
          <div className="pt-1">
            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-cyan-100 transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="text-xs font-mono px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`skill-tag text-xs px-2.5 py-1 rounded-lg border border-white/10 text-slate-500 bg-white/3`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Demo button */}
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r ${project.color} text-white text-sm font-semibold hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg`}
        >
          <ExternalLink size={14} />
          Live Demo on Hugging Face
        </a>

        {/* Bottom glow on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-64 opacity-10 rounded-full"
        style={{ background: 'radial-gradient(ellipse, #8b5cf6 0%, transparent 70%)' }}
      />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="section-label">03 / Projects</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Real-world AI applications — built, trained, and deployed with production-grade code.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* All projects CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <a
            href="https://huggingface.co/UMAR798"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm"
          >
            <span>🤗</span>
            View All on Hugging Face Spaces
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
