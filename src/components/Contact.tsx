import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send, ExternalLink, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'umarfarooqi6969@gmail.com',
    href: 'mailto:umarfarooqi6969@gmail.com',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 332 0418888',
    href: 'tel:+923320418888',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bahawalpur, Pakistan',
    href: 'https://maps.google.com/?q=Bahawalpur,Pakistan',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10 border-purple-500/20',
  },
];

const socials = [
  {
    icon: ExternalLink,
    label: 'GitHub',
    href: 'https://github.com',
    color: 'hover:border-white/40 hover:text-white',
    emoji: '🐙',
  },
  {
    icon: ExternalLink,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muhammad-umar-farooq-6964a430b',
    color: 'hover:border-blue-400/50 hover:text-blue-400',
    emoji: '💼',
  },
  {
    icon: ExternalLink,
    label: 'Hugging Face',
    href: 'https://huggingface.co/UMAR798',
    color: 'hover:border-yellow-400/50 hover:text-yellow-400',
    emoji: '🤗',
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-64 opacity-10 rounded-full"
        style={{ background: 'radial-gradient(ellipse, #06b6d4 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="section-label">06 / Contact</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <h3 className="text-xl font-bold text-white mb-2">Let's build something amazing together</h3>
            <p className="text-slate-400 leading-relaxed mb-8">
              I'm currently open to freelance projects, internship opportunities, and full-time AI
              developer roles. Whether you need an AI agent, a computer vision solution, or a full
              AI-powered application — I'm ready to help.
            </p>

            {/* Contact details */}
            <div className="space-y-4 mb-8">
              {contactInfo.map(({ icon: Icon, label, value, href, color, bgColor }) => (
                <a
                  key={label}
                  href={href}
                  target={label === 'Location' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className={`w-12 h-12 rounded-xl border ${bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-600 uppercase tracking-widest">{label}</div>
                    <div className="text-slate-300 font-medium group-hover:text-white transition-colors">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href, color, emoji }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/10 text-slate-400 text-sm font-medium transition-all duration-200 ${color}`}
                    title={label}
                  >
                    {emoji ? <span>{emoji}</span> : <Icon size={16} />}
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability indicator */}
            <div className="mt-8 glass border border-green-500/20 rounded-xl p-4 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-green-400 pulse-glow flex-shrink-0" />
              <div>
                <div className="text-white font-semibold text-sm">Currently Available</div>
                <div className="text-slate-500 text-xs mt-0.5">Open to part-time and remote opportunities</div>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="glass border border-white/8 rounded-2xl p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                  <p className="text-slate-400 mb-6">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Project Collaboration / Freelance / Inquiry"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/8 transition-all duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
