import { useInView } from 'react-intersection-observer';

const skillGroups = [
  {
    category: 'AI & Machine Learning',
    icon: '🧠',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/20',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'LangChain', level: 88 },
      { name: 'OpenAI API', level: 90 },
      { name: 'PyTorch', level: 80 },
      { name: 'Transformers', level: 82 },
      { name: 'scikit-learn', level: 85 },
      { name: 'OpenCV', level: 78 },
      { name: 'YOLO', level: 76 },
      { name: 'FAISS', level: 75 },
      { name: 'Gradio', level: 88 },
    ],
  },
  {
    category: 'Development',
    icon: '⚡',
    color: 'from-blue-500 to-violet-600',
    borderColor: 'border-blue-500/20',
    skills: [
      { name: 'React', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML / CSS', level: 92 },
      { name: 'Flask', level: 80 },
      { name: 'Streamlit', level: 87 },
      { name: 'REST APIs', level: 85 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'Pandas', level: 88 },
      { name: 'NumPy', level: 85 },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-purple-500 to-pink-600',
    borderColor: 'border-purple-500/20',
    skills: [
      { name: 'Hugging Face', level: 90 },
      { name: 'Groq API', level: 82 },
      { name: 'Google Colab', level: 90 },
      { name: 'Jupyter', level: 92 },
      { name: 'VS Code', level: 94 },
    ],
  },
];

const allTags = [
  { name: 'Python', category: 'ai' },
  { name: 'LangChain', category: 'ai' },
  { name: 'OpenAI', category: 'ai' },
  { name: 'PyTorch', category: 'ai' },
  { name: 'Transformers', category: 'ai' },
  { name: 'scikit-learn', category: 'ai' },
  { name: 'OpenCV', category: 'ai' },
  { name: 'YOLO', category: 'ai' },
  { name: 'FAISS', category: 'ai' },
  { name: 'Gradio', category: 'ai' },
  { name: 'React', category: 'dev' },
  { name: 'JavaScript', category: 'dev' },
  { name: 'HTML/CSS', category: 'dev' },
  { name: 'Flask', category: 'dev' },
  { name: 'Streamlit', category: 'dev' },
  { name: 'REST APIs', category: 'dev' },
  { name: 'Git', category: 'dev' },
  { name: 'Pandas', category: 'dev' },
  { name: 'NumPy', category: 'dev' },
  { name: 'Hugging Face', category: 'tools' },
  { name: 'Groq API', category: 'tools' },
  { name: 'Google Colab', category: 'tools' },
  { name: 'Jupyter', category: 'tools' },
  { name: 'VS Code', category: 'tools' },
];

type SkillGroup = typeof skillGroups[0];

function SkillGroupCard({ group, gi }: { group: SkillGroup; gi: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`glass border ${group.borderColor} rounded-2xl p-6 card-hover transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${gi * 150}ms` }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl">{group.icon}</span>
        <div>
          <h3 className="font-bold text-white text-sm">{group.category}</h3>
          <div className={`h-0.5 w-8 mt-1 rounded bg-gradient-to-r ${group.color}`} />
        </div>
      </div>

      {/* Skill bars */}
      {group.skills.map((skill, si) => (
        <div key={skill.name} className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
            <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${group.color} rounded-full transition-all duration-1000 ease-out`}
              style={{
                width: inView ? `${skill.level}%` : '0%',
                transitionDelay: `${si * 60 + 200}ms`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute right-0 bottom-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="section-label">04 / Skills</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            A comprehensive toolkit spanning AI/ML, full-stack development, and cutting-edge AI tooling.
          </p>
        </div>

        {/* Skill group cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillGroups.map((group, gi) => (
            <SkillGroupCard key={group.category} group={group} gi={gi} />
          ))}
        </div>

        {/* All skills tag cloud */}
        <div
          className={`glass border border-white/5 rounded-2xl p-8 transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-6 text-center">All Technologies</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {allTags.map((tag) => {
              const colorMap: Record<string, string> = {
                ai: 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10',
                dev: 'border-blue-500/30 text-blue-400 hover:bg-blue-500/10',
                tools: 'border-purple-500/30 text-purple-400 hover:bg-purple-500/10',
              };
              return (
                <span
                  key={tag.name}
                  className={`skill-tag text-sm px-4 py-2 rounded-xl border bg-white/3 font-medium transition-all duration-200 cursor-default ${colorMap[tag.category]}`}
                >
                  {tag.name}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
