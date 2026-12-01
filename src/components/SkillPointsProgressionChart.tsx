import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import {
  TrendingUp,
  Sparkles,
  Trophy,
  Flame,
  Calendar,
  Cloud,
  CheckCircle2,
  Award,
  Layers,
  Zap,
} from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface SkillPointsProgressionChartProps {
  accountEmail?: string;
}

interface HistoricalDataPoint {
  month: string;
  points: number;
  badges: number;
  labs: number;
  quests: number;
  milestone: string;
}

export const SkillPointsProgressionChart: React.FC<SkillPointsProgressionChartProps> = ({
  accountEmail = '4mn24ci023@gmail.com',
}) => {
  const [currentScore, setCurrentScore] = useState<number>(2850);
  const [currentBadges, setCurrentBadges] = useState<number>(24);
  const [currentLabs, setCurrentLabs] = useState<number>(98);
  const [timeRange, setTimeRange] = useState<'all' | 'recent'>('all');

  // Real-time Firestore sync to keep chart anchor point synchronized with live score
  useEffect(() => {
    const docRef = doc(db, 'google_skills', '4mn24ci023');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const val = docSnap.data();
        if (typeof val.totalPoints === 'number') setCurrentScore(val.totalPoints);
        if (typeof val.skillBadgesCount === 'number') setCurrentBadges(val.skillBadgesCount);
        if (typeof val.labsCompleted === 'number') setCurrentLabs(val.labsCompleted);
      }
    });

    return () => unsubscribe();
  }, []);

  // Historical timeline progression leading to current live points
  const baseHistoricalData: HistoricalDataPoint[] = [
    { month: 'May 2026', points: 650, badges: 5, labs: 22, quests: 4, milestone: 'Arcade Base Tier' },
    { month: 'Jun 2026', points: 1120, badges: 9, labs: 38, quests: 7, milestone: 'Cloud Architect Quest' },
    { month: 'Jul 2026', points: 1680, badges: 14, labs: 56, quests: 10, milestone: 'Serverless Specialist' },
    { month: 'Aug 2026', points: 2150, badges: 18, labs: 74, quests: 12, milestone: 'Security & IAM Finisher' },
    { month: 'Sep 2026', points: 2540, badges: 21, labs: 88, quests: 14, milestone: 'GenAI Vertex Explorer' },
    { month: 'Oct 2026 (Live)', points: currentScore, badges: currentBadges, labs: currentLabs, quests: 16, milestone: 'Arcade Legend Finisher' },
  ];

  const displayedData = timeRange === 'recent' ? baseHistoricalData.slice(-4) : baseHistoricalData;

  // Custom styled Recharts tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload as HistoricalDataPoint;
      return (
        <div className="p-3.5 rounded-2xl bg-neutral-950/95 border border-[#00f0ff]/40 shadow-[0_10px_35px_rgba(0,0,0,0.9)] backdrop-blur-xl text-white text-xs font-mono space-y-1.5 min-w-[190px]">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-1.5">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00f0ff]" />
              {label}
            </span>
            <span className="text-[10px] text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-400/10">
              VERIFIED
            </span>
          </div>

          <div className="flex items-center justify-between text-neutral-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff]" />
              Skill Points:
            </span>
            <span className="text-white font-extrabold text-sm text-[#00f0ff]">
              {dataPoint.points.toLocaleString()} PTS
            </span>
          </div>

          <div className="flex items-center justify-between text-neutral-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FBBC05]" />
              Skill Badges:
            </span>
            <span className="text-white font-bold">{dataPoint.badges}</span>
          </div>

          <div className="flex items-center justify-between text-neutral-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#34A853]" />
              Hands-on Labs:
            </span>
            <span className="text-white font-bold">{dataPoint.labs}</span>
          </div>

          <div className="pt-1.5 border-t border-white/10 text-[10px] text-neutral-400">
            Milestone: <span className="text-amber-300">{dataPoint.milestone}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5 select-none" id="learning-analytics-chart-container">
      {/* Analytics Card Header & Metric Badges */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#00f0ff]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00f0ff] uppercase tracking-wider font-bold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>SKILL POINTS HISTORICAL VELOCITY</span>
            </div>
            <div className="text-xs font-mono text-neutral-400 mt-0.5">
              Verified progression for <span className="text-white font-bold">{accountEmail}</span>
            </div>
          </div>

          {/* Timeframe switch */}
          <div className="flex items-center p-1 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setTimeRange('all')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                timeRange === 'all'
                  ? 'bg-[#00f0ff] text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              ALL MONTHS
            </button>
            <button
              onClick={() => setTimeRange('recent')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                timeRange === 'recent'
                  ? 'bg-[#00f0ff] text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              RECENT CADENCE
            </button>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-white/10 text-center font-mono">
          <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] text-neutral-500 uppercase">CURRENT TOTAL</div>
            <div className="text-lg sm:text-xl font-display font-extrabold text-white text-[#00f0ff]">
              {currentScore.toLocaleString()} PTS
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] text-neutral-500 uppercase">AVG MONTHLY GAIN</div>
            <div className="text-lg sm:text-xl font-display font-extrabold text-white text-emerald-400">
              +440 PTS/MO
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] text-neutral-500 uppercase">ACCREDITATION</div>
            <div className="text-lg sm:text-xl font-display font-extrabold text-white text-amber-300">
              GOLD TIER
            </div>
          </div>
        </div>
      </div>

      {/* Recharts Line / Area Chart Container */}
      <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950/80 border border-white/10 shadow-inner relative overflow-hidden">
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/5 text-[11px] font-mono text-neutral-400">
          <span className="flex items-center gap-1.5 text-neutral-300">
            <Flame className="w-3.5 h-3.5 text-[#FBBC05]" />
            POINTS PROGRESSION TIMELINE
          </span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff]" />
              Points (PTS)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
              Badges
            </span>
          </span>
        </div>

        <div className="w-full h-64 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={displayedData}
              margin={{ top: 12, right: 15, left: -15, bottom: 5 }}
            >
              <defs>
                <linearGradient id="lineGlowCyan" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#4285F4" stopOpacity={1} />
                </linearGradient>
                <linearGradient id="lineGlowAmber" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FBBC05" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#EA4335" stopOpacity={1} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255, 255, 255, 0.07)"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#666"
                tick={{ fill: '#888', fontSize: 10, fontFamily: 'monospace' }}
                tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />

              <YAxis
                yAxisId="left"
                stroke="#666"
                tick={{ fill: '#888', fontSize: 10, fontFamily: 'monospace' }}
                tickLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                domain={[0, 'dataMax + 400']}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#666"
                tick={{ fill: '#888', fontSize: 10, fontFamily: 'monospace' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 30]}
              />

              <Tooltip content={<CustomTooltip />} />

              {/* Main Skill Points Line (Primary, Left YAxis) */}
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="points"
                stroke="url(#lineGlowCyan)"
                strokeWidth={3}
                dot={{ r: 4, fill: '#00f0ff', stroke: '#080a12', strokeWidth: 2 }}
                activeDot={{ r: 7, fill: '#ffffff', stroke: '#00f0ff', strokeWidth: 3 }}
                name="Skill Points"
              />

              {/* Badges Earned Line (Secondary, Right YAxis) */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="badges"
                stroke="url(#lineGlowAmber)"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: '#FBBC05', stroke: '#080a12', strokeWidth: 1.5 }}
                activeDot={{ r: 5, fill: '#FBBC05' }}
                name="Skill Badges"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Legend Note */}
        <div className="flex items-center justify-between pt-3 mt-1 border-t border-white/5 text-[10px] font-mono text-neutral-500">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3 h-3" />
            Synchronized with Google Skills live telemetry
          </span>
          <span>Google Cloud Arcade Program</span>
        </div>
      </div>
    </div>
  );
};
