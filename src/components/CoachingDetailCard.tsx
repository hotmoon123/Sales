import React from 'react';
import { motion } from 'motion/react';
import { CoachingCard } from '../types';
import { 
  Award, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Compass, 
  Users, 
  ShieldAlert,
  Star
} from 'lucide-react';

interface CoachingDetailCardProps {
  card: CoachingCard;
}

export const CoachingDetailCard: React.FC<CoachingDetailCardProps> = ({ card }) => {
  const {
    strengths,
    opportunities,
    summary,
    coachingScore,
    talkRatioSales,
    talkRatioProspect,
    keyObjection,
    objectionHandlingScore
  } = card;

  // Determine color scheme for main coaching score
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (score >= 75) return 'text-indigo-600 bg-indigo-50 border-indigo-100';
    if (score >= 60) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-rose-600 bg-rose-50 border-rose-100';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* LEFT COLUMN: PRIMARY METRICS WIDGET */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        
        {/* Coaching Grade Ring & Scorecard */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="w-full">
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">
              DEVELOPMENT SCORE
            </span>
            <h4 className="text-sm text-slate-500 font-medium mt-1">Review Grade</h4>
          </div>

          <div className="my-6 relative flex items-center justify-center">
            {/* SVG Progress Ring */}
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#f1f5f9"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke={coachingScore >= 85 ? "#10b981" : coachingScore >= 70 ? "#4f46e5" : "#f59e0b"}
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={351.8}
                strokeDashoffset={351.8 - (351.8 * coachingScore) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-slate-900 font-mono">{coachingScore}</span>
              <span className="text-[10px] font-bold text-slate-400">/ 100</span>
            </div>
          </div>

          <div className={`px-4 py-1.5 rounded-full border text-xs font-semibold ${getScoreColor(coachingScore)}`}>
            {coachingScore >= 90 ? 'Outstanding Execution' : coachingScore >= 75 ? 'Strong Performance' : coachingScore >= 60 ? 'Requires Refinement' : 'Critical Focus Needed'}
          </div>
        </div>

        {/* Talk Ratio Balance Sheet */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-400" />
              CONVERSATIONAL SPLIT
            </h4>
            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-medium">Talk Ratio</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-xs font-semibold text-slate-500">Salesperson</span>
                <p className="text-2xl font-extrabold text-indigo-600 font-mono leading-none mt-1">{talkRatioSales}%</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-500">Customer</span>
                <p className="text-2xl font-extrabold text-amber-500 font-mono leading-none mt-1">{talkRatioProspect}%</p>
              </div>
            </div>

            {/* Custom slider ratio visualizer */}
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex">
              <div 
                className="h-full bg-indigo-500 transition-all duration-500" 
                style={{ width: `${talkRatioSales}%` }} 
              />
              <div 
                className="h-full bg-amber-500 transition-all duration-500" 
                style={{ width: `${talkRatioProspect}%` }} 
              />
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              {talkRatioSales > 60 
                ? "💡 Salesperson talk ratio is high. Try using more open-ended questions to allow the customer to express pain points."
                : talkRatioSales < 45
                ? "💡 High prospect ratio is great for discovery. Ensure you maintain structure and transition into product value points when appropriate."
                : "🏆 Ideal collaborative talk ratio! Great balance between proactive discovery coaching and client engagement."}
            </p>
          </div>
        </div>

        {/* Objection Scorecard */}
        {keyObjection && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono flex items-center gap-1.5 mb-2.5">
                <ShieldAlert className="w-4 h-4 text-slate-400" />
                KEY OPPONENT BARRIER
              </h4>
              <p className="text-sm font-semibold text-slate-750 bg-slate-50 border border-slate-100 p-3 rounded-lg leading-relaxed">
                "{keyObjection}"
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400">Handling Grade</span>
                <p className="text-sm font-bold text-slate-800 font-mono">
                  {objectionHandlingScore || 0} / 10
                </p>
              </div>
              <div className="flex gap-1" id="objection-stars">
                {Array.from({ length: 10 }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${
                      i < (objectionHandlingScore || 0) 
                        ? 'text-amber-500 fill-amber-500' 
                        : 'text-slate-200'
                    }`} 
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: DETAILED STRENGTHS AND MISS OPPORTUNITIES */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Coach Commentary Box */}
        <div className="bg-gradient-to-r from-indigo-950 to-slate-900 rounded-xl p-6 text-white shadow-md relative overflow-hidden border border-slate-800">
          <div className="absolute right-0 bottom-0 top-0 translate-x-12 opacity-5 pointer-events-none">
            <Compass className="w-72 h-72" />
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-indigo-300" />
            </div>
            <h3 className="font-bold text-md tracking-tight font-sans">Executive AI Coaching Summary</h3>
          </div>
          <p className="text-indigo-200/90 text-sm leading-relaxed font-sans font-medium">
            {summary}
          </p>
        </div>

        {/* AI Coaching Card - Deep Indigo "Professional Polish" component */}
        <div className="flex-1 bg-indigo-950 text-white rounded-xl shadow-lg flex flex-col border border-indigo-900/50 overflow-hidden">
          
          <div className="p-4 border-b border-white/10 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h2 className="text-xs font-bold uppercase tracking-widest opacity-90 font-mono">
              AI Coaching Insights
            </h2>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-px bg-indigo-900/40">
            {/* Key Wins */}
            <div className="p-6 bg-indigo-950">
              <h3 className="text-emerald-400 text-sm font-bold flex items-center gap-2 mb-4">
                <div className="w-1.5 h-6 bg-emerald-400 rounded-full"></div> 
                Key Wins
              </h3>
              <motion.ul 
                className="space-y-4"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.15
                    }
                  }
                }}
              >
                {strengths.map((str, index) => {
                  const cleanText = str.replace(/^\*\*(.*?)\*\*:/g, '$1 —');
                  const halves = cleanText.split('—');
                  return (
                    <motion.li 
                      key={index}
                      variants={{
                        hidden: { opacity: 0, y: 15 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      className="flex gap-3 text-sm alignment-start"
                    >
                      <span className="text-emerald-400 font-extrabold font-mono text-base shrink-0">
                        {`0${index + 1}`}
                      </span>
                      <div className="opacity-90 leading-relaxed text-slate-100">
                        {halves.length > 1 ? (
                          <p>
                            <strong className="text-emerald-300 font-bold">{halves[0]}</strong>
                            <span className="text-slate-200">{halves.slice(1).join('—')}</span>
                          </p>
                        ) : (
                          <p>{str}</p>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>

            {/* Opportunities */}
            <div className="p-6 bg-indigo-950 border-t md:border-t-0 md:border-l border-slate-800">
              <h3 className="text-amber-400 text-sm font-bold flex items-center gap-2 mb-4">
                <div className="w-1.5 h-6 bg-amber-400 rounded-full"></div> 
                Opportunities
              </h3>
              <motion.ul 
                className="space-y-4"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.15,
                      delayChildren: 0.2
                    }
                  }
                }}
              >
                {opportunities.map((opp, index) => {
                  const cleanText = opp.replace(/^\*\*(.*?)\*\*:/g, '$1 —');
                  const halves = cleanText.split('—');
                  return (
                    <motion.li 
                      key={index}
                      variants={{
                        hidden: { opacity: 0, x: 15 },
                        visible: { opacity: 1, x: 0 }
                      }}
                      className="flex gap-3 text-sm alignment-start"
                    >
                      <span className="text-amber-400 font-extrabold font-mono text-base shrink-0">
                        {`0${index + 1}`}
                      </span>
                      <div className="opacity-90 leading-relaxed text-slate-100">
                        {halves.length > 1 ? (
                          <p>
                            <strong className="text-amber-300 font-bold">{halves[0]}</strong>
                            <span className="text-slate-200">{halves.slice(1).join('—')}</span>
                          </p>
                        ) : (
                          <p>{opp}</p>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>
          </div>

          <div className="p-3 bg-white/5 text-center text-[10px] uppercase font-bold tracking-wider opacity-75 font-mono">
            Structured Conversation Audit Verified
          </div>

        </div>

      </div>
    </div>
  );
};
