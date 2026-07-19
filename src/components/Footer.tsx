import { Heart, Brain, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative py-12 border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: 'linear-gradient(to top, rgba(6,182,212,0.03), transparent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & credit */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">Muhammad Umar Farooq</div>
              <div className="text-slate-600 text-xs">AI Application Developer</div>
            </div>
          </div>

          {/* Center */}
          <div className="flex items-center gap-2 text-slate-600 text-xs">
            <span>Built with</span>
            <Heart size={12} className="text-red-400 fill-red-400" />
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 glass border border-white/10 px-4 py-2 rounded-xl text-slate-400 text-sm hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200 group"
          >
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </button>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-700 text-xs font-mono">
            © {new Date().getFullYear()} Muhammad Umar Farooq · Bahawalpur, Pakistan · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
