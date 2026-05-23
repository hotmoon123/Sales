import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TranscriptSegment } from '../types';
import { Search, Users, Play, Milestone } from 'lucide-react';

interface TranscriptViewerProps {
  transcript: TranscriptSegment[];
  highlightTimestamp?: string | null;
}

export const TranscriptViewer: React.FC<TranscriptViewerProps> = ({ 
  transcript, 
  highlightTimestamp 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const segmentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const filteredTranscript = useMemo(() => {
    if (!searchTerm.trim()) return transcript;
    return transcript.filter(seg => 
      seg.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seg.speaker.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [transcript, searchTerm]);

  // Handle auto-scroll to matching timestamps clicked in the Sentiment Graph
  useEffect(() => {
    if (highlightTimestamp) {
      // Find the closest segment matching the timestamp or preceding it
      const matchingSegment = transcript.find(seg => seg.timestamp === highlightTimestamp) ||
                              transcript.find(seg => seg.timestamp.startsWith(highlightTimestamp.split(':')[0]));

      if (matchingSegment) {
        const refKey = `${matchingSegment.timestamp}-${matchingSegment.speaker}`;
        const element = segmentRefs.current[refKey];
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }, [highlightTimestamp, transcript]);

  // Helper to highlight search keywords in the text
  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-amber-100 text-amber-900 px-0.5 rounded font-medium">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[520px]">
      
      {/* Search and Header panel */}
      <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50 rounded-t-xl">
        <div>
          <h2 className="text-xs font-bold uppercase text-slate-500 tracking-widest flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-500 shrink-0" />
            Diarized Transcript
          </h2>
          <p className="text-[11px] text-slate-400 mt-1">
            Timeline dialogue log between the sales representative and the customer prospect.
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative w-full sm:w-56">
          <label htmlFor="transcript-search" className="sr-only">Search conversation text</label>
          <Search className="absolute left-2.5 top-2 h-3 w-3 text-slate-400" />
          <input
            id="transcript-search"
            type="text"
            placeholder="Search conversation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded-md text-xs font-sans text-slate-600 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Main transcript timeline */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 font-sans max-h-[440px] scroll-smooth">
        {filteredTranscript.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="p-3 bg-slate-50 rounded-full border border-slate-200 mb-2">
              <Search className="w-5 h-5 text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-700">No transcripts fit your search</p>
            <p className="text-xs text-slate-400 mt-1">Try seeking a different topic or name.</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {filteredTranscript.map((segment, index) => {
              const isSales = segment.speaker.includes('Salesperson');
              const refKey = `${segment.timestamp}-${segment.speaker}`;
              const isHighlighted = highlightTimestamp === segment.timestamp;

              return (
                <motion.div
                  key={refKey}
                  ref={el => { segmentRefs.current[refKey] = el; }}
                  layout="position"
                  animate={{
                    backgroundColor: isHighlighted ? 'rgba(79, 70, 229, 0.05)' : 'rgba(255, 255, 255, 0)',
                    borderColor: isHighlighted ? 'rgba(99, 102, 241, 0.2)' : 'rgba(241, 245, 249, 0.5)',
                    scale: isHighlighted ? 1.012 : 1,
                    y: isHighlighted ? -1 : 0
                  }}
                  whileHover={{ backgroundColor: isHighlighted ? 'rgba(79, 70, 229, 0.07)' : 'rgba(248, 250, 252, 0.7)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className={`flex gap-3 items-start p-3.5 rounded-lg border ${
                    isHighlighted 
                      ? 'shadow-xs border-indigo-200' 
                      : 'border-slate-100/30'
                  }`}
                >
                  {/* Visual Avatar */}
                  <div 
                    className={`flex-none w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0 select-none ${
                      isSales 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {isSales ? 'SR' : 'PR'}
                  </div>

                  {/* Speaker Dialogue and Timestamp details */}
                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-slate-700 text-xs flex items-center justify-between font-sans">
                      <span className="flex items-center gap-1.5">
                        <span className="text-slate-800">{segment.speaker}</span>
                        <span className="text-slate-400 font-mono font-normal text-[10px] bg-slate-100 px-1 rounded">{segment.timestamp}</span>
                      </span>
                      {isHighlighted && (
                        <motion.span 
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-[9px] bg-indigo-100 px-2 py-0.5 rounded text-indigo-700 font-bold uppercase tracking-wider font-sans shrink-0"
                        >
                          Focused Segment
                        </motion.span>
                      )}
                    </p>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {highlightText(segment.text, searchTerm)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>

      {/* Info indicator */}
      <div className="p-3 bg-slate-50/50 border-t border-slate-100 rounded-b-xl flex items-center justify-between text-xs text-slate-500 font-mono">
        <span>Showing {filteredTranscript.length} dialogue blocks</span>
        <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-600">
          SR = Sales Rep • PR = Prospect
        </span>
      </div>
    </div>
  );
};
