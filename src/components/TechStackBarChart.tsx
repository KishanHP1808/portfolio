import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, BarChart3, Sparkles } from 'lucide-react';

interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'AI & ML' | 'Tools & Architecture';
  proficiency: number; // 0 to 100 score
  usageScore: number; // Hours or relative usage
  color: string;
}

const TECH_DATA: TechItem[] = [
  { name: 'Python', category: 'Backend', proficiency: 98, usageScore: 95, color: '#00f0ff' },
  { name: 'JavaScript', category: 'Frontend', proficiency: 95, usageScore: 98, color: '#38bdf8' },
  { name: 'TypeScript', category: 'Frontend', proficiency: 92, usageScore: 90, color: '#00e5ff' },
  { name: 'React', category: 'Frontend', proficiency: 96, usageScore: 96, color: '#a855f7' },
  { name: 'Django / DRF', category: 'Backend', proficiency: 90, usageScore: 88, color: '#10b981' },
  { name: 'FastAPI', category: 'Backend', proficiency: 92, usageScore: 85, color: '#f59e0b' },
  { name: 'Machine Learning', category: 'AI & ML', proficiency: 88, usageScore: 82, color: '#ec4899' },
  { name: 'LangChain & Agents', category: 'AI & ML', proficiency: 86, usageScore: 80, color: '#6366f1' },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 96, usageScore: 94, color: '#06b6d4' },
  { name: 'Git & GitHub', category: 'Tools & Architecture', proficiency: 95, usageScore: 95, color: '#8b5cf6' },
  { name: 'Docker', category: 'Tools & Architecture', proficiency: 84, usageScore: 78, color: '#3b82f6' },
  { name: 'NVIDIA Optimization', category: 'Tools & Architecture', proficiency: 90, usageScore: 88, color: '#76b900' },
  { name: 'Figma (UI/UX)', category: 'Frontend', proficiency: 92, usageScore: 90, color: '#f43f5e' },
];

export const TechStackBarChart: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [metric, setMetric] = useState<'proficiency' | 'usageScore'>('proficiency');
  const [hoveredItem, setHoveredItem] = useState<TechItem | null>(null);

  const filteredData = selectedCat === 'ALL'
    ? TECH_DATA
    : TECH_DATA.filter((item) => item.category === selectedCat);

  const categories = ['ALL', 'Frontend', 'Backend', 'AI & ML', 'Tools & Architecture'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#0a1128]/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-[0_0_30px_rgba(0,240,255,0.1)] mb-12"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <BarChart3 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Interactive Analytics</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white tracking-tight flex items-center gap-3">
            Tech Stack Distribution
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Breakdown of primary development languages, framework competencies, and tooling usage metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-start lg:justify-end">
          {/* Metric Toggle */}
          <div className="bg-black/50 border border-cyan-500/20 rounded-xl p-1 flex items-center">
            <button
              onClick={() => setMetric('proficiency')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                metric === 'proficiency'
                  ? 'bg-cyan-500 text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Proficiency Level (%)
            </button>
            <button
              onClick={() => setMetric('usageScore')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                metric === 'usageScore'
                  ? 'bg-cyan-500 text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Activity & Usage Index
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-white/10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              selectedCat === cat
                ? 'bg-cyan-500/20 border border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)] font-semibold'
                : 'bg-black/40 border border-white/10 text-gray-400 hover:border-cyan-500/40 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Custom High-Performance Bar Chart */}
      <div className="w-full py-4 min-h-[340px] flex flex-col justify-end">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 items-end h-72 pb-6 border-b border-white/10 relative">
          {filteredData.map((item, index) => {
            const val = item[metric];
            return (
              <div
                key={item.name}
                className="flex flex-col items-center h-full justify-end group relative"
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Value Label on Hover / Top */}
                <span className="text-[11px] font-mono font-bold text-cyan-300 mb-2 opacity-90 group-hover:scale-110 transition-transform">
                  {val}%
                </span>

                {/* Bar */}
                <div className="w-full max-w-[48px] bg-white/5 rounded-t-xl overflow-hidden h-full flex items-end p-1 border border-white/10 group-hover:border-cyan-500/50 transition-colors">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-t-lg transition-all duration-300 group-hover:brightness-125"
                    style={{
                      backgroundColor: item.color,
                      boxShadow: `0 0 15px ${item.color}66`
                    }}
                  />
                </div>

                {/* Name Label */}
                <span className="text-xs font-mono text-gray-300 mt-3 text-center truncate w-full group-hover:text-white transition-colors">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hover Details Card */}
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400 font-mono pt-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <span>{hoveredItem ? `${hoveredItem.name} — ${hoveredItem.category} (${metric === 'proficiency' ? 'Proficiency: ' + hoveredItem.proficiency + '%' : 'Usage Index: ' + hoveredItem.usageScore})` : 'Hover over any bar to inspect metrics'}</span>
        </div>
        <span className="text-cyan-400 font-bold">{filteredData.length} items displayed</span>
      </div>
    </motion.div>
  );
};
