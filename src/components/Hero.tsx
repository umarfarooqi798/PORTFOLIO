import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Sparkles, Zap } from 'lucide-react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number[];
}

function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const nodes: Node[] = [];
    const NODE_COUNT = 60;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        connections: [],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move nodes
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
      });

      // Draw connections
      const MAX_DIST = 160;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.35;
            // Gradient line
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, `rgba(6,182,212,${alpha})`);
            grad.addColorStop(0.5, `rgba(99,102,241,${alpha * 0.7})`);
            grad.addColorStop(1, `rgba(59,130,246,${alpha})`);
            ctx.beginPath();
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((node, i) => {
        const hue = (i / nodes.length) * 60 + 180; // cyan to blue range
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.8)`;
        ctx.fill();
        // Glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.1)`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70"
      style={{ pointerEvents: 'none' }}
    />
  );
}

const titles = [
  'AI Application Developer',
  'AI Agent Specialist',
  'LLM Engineer',
  'Computer Vision Expert',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = titles[titleIndex];
    let i = displayed.length;
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (i < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, i + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (i > 0) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, i - 1)), 35);
      } else {
        setTitleIndex((prev) => (prev + 1) % titles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, titleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-12"
      style={{ background: 'linear-gradient(135deg, #050b18 0%, #0a1628 50%, #050b18 100%)' }}
    >
      {/* Neural network background */}
      <NeuralCanvas />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050b18]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(ellipse, #06b6d4 0%, transparent 70%)' }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/6 w-3 h-3 rounded-full bg-cyan-400 opacity-60 float-animation" />
      <div className="absolute top-1/3 right-1/5 w-2 h-2 rounded-full bg-blue-400 opacity-50 float-animation" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-purple-400 opacity-40 float-animation" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-4 h-4 rounded-full bg-cyan-500 opacity-30 float-animation" style={{ animationDelay: '0.5s' }} />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass border border-cyan-500/30 rounded-full px-4 py-2 mb-8 animate-slide-in-up">
          <Sparkles size={14} className="text-cyan-400" />
          <span className="font-mono text-xs text-cyan-300 tracking-wider">
            Available for Opportunities
          </span>
          <span className="w-2 h-2 rounded-full bg-green-400 pulse-glow" />
        </div>

        {/* Name */}
        <h1 className="animate-slide-in-up delay-100 text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 leading-tight tracking-tight">
          Muhammad
          <br />
          <span className="gradient-text text-glow">Umar Farooq</span>
        </h1>

        {/* Animated title */}
        <div className="animate-slide-in-up delay-200 flex items-center justify-center gap-3 mb-6 h-12">
          <Zap size={20} className="text-cyan-400 flex-shrink-0" />
          <p className="font-mono text-xl md:text-2xl text-cyan-300 cursor-blink min-w-[280px] text-left">
            {displayed}
          </p>
        </div>

        {/* Tagline */}
        <p className="animate-slide-in-up delay-300 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Building intelligent, real-world AI solutions —
          <br className="hidden sm:block" />
          from <span className="text-cyan-400 font-medium">LLM agents</span> to{' '}
          <span className="text-blue-400 font-medium">computer vision</span>
        </p>

        {/* CTA Buttons */}
        <div className="animate-slide-in-up delay-400 flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="btn-primary px-8 py-4 rounded-xl text-white font-bold text-base flex items-center gap-2"
          >
            <span>View Projects</span>
            <span className="text-lg">→</span>
          </a>
          <a
            href="#contact"
            className="btn-outline px-8 py-4 rounded-xl font-bold text-base"
          >
            Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-in delay-600 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { value: '5+', label: 'AI Projects' },
            { value: '2+', label: 'Certifications' },
            { value: '∞', label: 'Curiosity' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-4 border border-white/5">
              <div className="text-2xl font-black gradient-text-alt">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-800">
        <span className="font-mono text-xs text-slate-600 tracking-widest">SCROLL</span>
        <ChevronDown size={20} className="text-cyan-500 float-animation" />
      </div>
    </section>
  );
}
