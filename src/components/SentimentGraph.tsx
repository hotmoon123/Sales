import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { SentimentDataPoint } from '../types';
import { TrendingUp, UserCheck, MessageSquare } from 'lucide-react';

interface SentimentGraphProps {
  data: SentimentDataPoint[];
  onTimeClick?: (timestamp: string) => void;
}

export const SentimentGraph: React.FC<SentimentGraphProps> = ({ data, onTimeClick }) => {
  const [pinnedData, setPinnedData] = useState<any>(null);

  // Custom interactive tooltip with insights on hover
  const CustomTooltip = ({ active, payload, label, isPinned }: any) => {
    if (active && payload && payload.length) {
      const spVal = payload[0]?.value;
      const prVal = payload[1]?.value;
      const note = payload[0]?.payload?.note || payload[1]?.payload?.note;

      return (
        <div className={`bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl text-xs text-slate-100 max-w-xs transition-all ${isPinned ? 'ring-2 ring-indigo-500 shadow-indigo-500/20' : ''}`}>
          <div className="flex justify-between items-start mb-1.5 gap-4">
            <p className="font-semibold text-slate-400 flex items-center gap-1">
              <span>Timestamp:</span>
              <span className="font-mono text-white bg-slate-800 px-1.5 py-0.5 rounded font-bold">{label}</span>
            </p>
            {isPinned && <span className="text-[9px] uppercase font-bold text-indigo-400 bg-indigo-500/20 px-1.5 py-0.5 rounded">Pinned</span>}
          </div>
          <div className="space-y-1 mb-2">
            <p className="flex items-center justify-between gap-4 font-sans">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Salesperson:
              </span>
              <span className="font-mono font-bold text-slate-100">{spVal}/10</span>
            </p>
            <p className="flex items-center justify-between gap-4 font-sans">
              <span className="flex items-center gap-1 text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Prospect:
              </span>
              <span className="font-mono font-bold text-slate-100">{prVal}/10</span>
            </p>
          </div>
          {note && (
            <div className="pt-2 border-t border-slate-800 text-slate-300 italic flex gap-1.5 items-start font-sans leading-relaxed">
              <MessageSquare className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
              <span>{note}</span>
            </div>
          )}
          {!isPinned && (
            <p className="text-[10px] text-slate-500 mt-2 text-center border-t border-slate-800/50 pt-1">
              Click point to pin / inspect
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const handleChartClick = (state: any) => {
    if (state && state.activeLabel) {
      if (onTimeClick) onTimeClick(state.activeLabel);
      
      if (pinnedData && pinnedData.label === state.activeLabel) {
        setPinnedData(null);
      } else {
        setPinnedData({
          label: state.activeLabel,
          payload: state.activePayload,
          coordinate: state.activeCoordinate
        });
      }
    } else {
      setPinnedData(null);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
      <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50 rounded-t-xl">
        <h2 className="text-xs font-bold uppercase text-slate-500 tracking-widest flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-600 shrink-0" />
          Sentiment & Engagement Timeline
        </h2>
        
        <div className="flex gap-4 text-[10px] font-bold text-slate-600">
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
            Salesperson Energy
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
            Prospect Interest
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-slate-500 text-xs mb-4">
          Compare active-listening rhythm and conversational energy over the duration of this call.
        </p>

        <div className="h-[280px] w-full relative" id="sentiment-graph-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            onClick={handleChartClick}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorProspect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              stroke="#64748b" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              domain={[0, 10]}
              tickCount={6}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }} />
            <Area 
              name="Salesperson Energy"
              type="monotone" 
              dataKey="salespersonEngagement" 
              stroke="#10b981" 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorSales)" 
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area 
              name="Prospect Interest"
              type="monotone" 
              dataKey="prospectEngagement" 
              stroke="#f59e0b" 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorProspect)" 
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
        {pinnedData && (
          <div 
            className="absolute pointer-events-none z-10"
            style={{ 
              left: Math.max(80, Math.min(pinnedData.coordinate.x, 500)), 
              top: Math.max(10, (pinnedData.coordinate.y || 40) - 20),
              transform: 'translate(-50%, -100%)' 
            }}
          >
            <CustomTooltip active={true} payload={pinnedData.payload} label={pinnedData.label} isPinned={true} />
          </div>
        )}
      </div>
      </div>

      <div className="p-3 bg-slate-50/50 border-t border-slate-100 rounded-b-xl flex items-center justify-between text-xs text-slate-500 font-medium">
        <span className="flex items-center gap-1.5 px-2">
          <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
          <span>Interactive timeline: Click any node to jump to its corresponding segment in the transcript.</span>
        </span>
      </div>
    </div>
  );
};
