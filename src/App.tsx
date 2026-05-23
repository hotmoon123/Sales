import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { demoCalls } from './data/demoCalls';
import { SalesAnalysisResult } from './types';
import { SentimentGraph } from './components/SentimentGraph';
import { CoachingDetailCard } from './components/CoachingDetailCard';
import { TranscriptViewer } from './components/TranscriptViewer';
import { generateAnalysisPDF } from './utils/pdfGenerator';
import { 
  Upload, 
  Settings, 
  HelpCircle, 
  Database,
  CheckCircle2,
  AlertCircle,
  Clock,
  Briefcase,
  PlayCircle,
  FileAudio,
  Activity,
  User,
  Check,
  Search,
  Sparkles,
  Info,
  Award
} from 'lucide-react';

export default function App() {
  const [calls, setCalls] = useState<SalesAnalysisResult[]>([]);
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const [highlightedTime, setHighlightedTime] = useState<string | null>(null);

  // Loading and analysis states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [progressFileName, setProgressFileName] = useState('');

  // API key warnings or simulation confirmations
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'warning' | 'success' | 'info' } | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<'info' | 'analytics' | 'coaching'>('info');

  const activeCall = calls.find(c => c.id === selectedCallId) || calls[0];

  // Simulated incremental loading steps to keep users engaged and informed during processing
  const loadingSteps = [
    "Reading audio wave structures...",
    "Diarizing conversation timelines and separating speakers (A vs B)...",
    "Running structural semantic assessment to capture metrics...",
    "Evaluating key customer objections and salesperson posture...",
    "Assembling coaching insights card and final dashboard visualization..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAnalyzing) {
      interval = setInterval(() => {
        setAnalysisStep(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 2500);
    } else {
      setAnalysisStep(0);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  // Audio Upload and API payload ingestion
  const handleAudioUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    await processAudioFile(files[0]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processAudioFile(files[0]);
    }
  };

  const processAudioFile = async (file: File) => {
    // Basic verification 
    if (!file.type.match('audio.*') && !file.name.endsWith('.mp3') && !file.name.endsWith('.wav') && !file.name.endsWith('.m4a')) {
      setFeedbackMsg({
        text: "Unsupported file format. Please upload standard audio files (.mp3, .wav, or .m4a)",
        type: 'warning'
      });
      return;
    }

    setProgressFileName(file.name);
    setIsAnalyzing(true);
    setFeedbackMsg(null);

    // Convert file to base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64Data = reader.result as string;
        
        console.log(`Sending analyze request for file: ${file.name}`);
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            audioBase64: base64Data,
            filename: file.name,
            mimeType: file.type || 'audio/mp3'
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP processing error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.result) {
          const newCallResult: SalesAnalysisResult = data.result;
          setCalls(prev => [newCallResult, ...prev]);
          setSelectedCallId(newCallResult.id);

          setFeedbackMsg({
            text: `Successfully analyzed "${file.name}" with Gemini. Dynamic transcription dashboard loaded!`,
            type: 'success'
          });
        } else {
          throw new Error(data.error || "Failed to receive valid analysis result from backend.");
        }

      } catch (err: any) {
        console.error("Audio onboarding failed:", err);
        setFeedbackMsg({
          text: `Analysis failed: ${err.message || "An exception occurred during execution."}`,
          type: 'warning'
        });
      } finally {
        setIsAnalyzing(false);
      }
    };

    reader.onerror = () => {
      setFeedbackMsg({
        text: "Error reading audio files into the platform buffer.",
        type: 'warning'
      });
      setIsAnalyzing(false);
    };
  };

  const handleTimeClick = (timestamp: string) => {
    setHighlightedTime(timestamp);
    // Reset highlight after brief duration so it flashes elegantly
    setTimeout(() => setHighlightedTime(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans select-none">
      
      {/* PROFESSIONAL PLATFORM HEADER */}
      <header className="flex-none h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-4">
          <img 
            src="/src/assets/images/echoscale_text_logo_1779550992109.png" 
            alt="EchoScale AI Logo" 
            className="h-10 md:h-14 w-auto object-contain mix-blend-multiply" 
          />
          <span className="hidden sm:inline-block text-slate-300 ml-1">|</span>
          <span className="hidden sm:inline-block text-xs font-semibold text-slate-400 font-mono tracking-wider">SALES COACHIVITY</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {activeCall && (
            <div className="text-right hidden md:block">
              <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Call Analysis</p>
              <p className="text-sm font-medium text-slate-700">{activeCall.topic}</p>
            </div>
          )}
          {activeCall && (
            <button 
              onClick={() => {
                // Copy report summary to clipboard
                navigator.clipboard.writeText(`Report: ${activeCall.topic}\nScore: ${activeCall.coachingCard.coachingScore}/100\nSummary: ${activeCall.coachingCard.summary}`);
                setFeedbackMsg({
                  text: "EchoScale report metrics successfully copied to clipboard system buffer!",
                  type: 'success'
                });
              }}
              className="px-3 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline-block">Copy Summary</span>
            </button>
          )}
          {activeCall && (
            <button 
              onClick={() => {
                generateAnalysisPDF(activeCall);
                setFeedbackMsg({
                  text: `Comprehensive PDF dashboard report for "${activeCall.topic}" has been prepared and downloaded!`,
                  type: 'success'
                });
              }}
              className="px-3 py-2 sm:px-4 sm:py-2 bg-indigo-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer flex items-center gap-2"
            >
              <svg className="w-4 h-4 shrink-0 text-indigo-100" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              <span className="hidden sm:inline-block">Download Full Analysis</span>
            </button>
          )}
        </div>
      </header>

      {/* SYSTEM NOTIFICATION FEEDBACK BAR */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -15 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -15 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className={`overflow-hidden border-b text-xs flex justify-center items-center gap-3.5 select-none ${
              feedbackMsg.type === 'warning' 
                ? 'bg-rose-50 border-rose-100 text-rose-850 p-4' 
                : feedbackMsg.type === 'success'
                ? 'bg-emerald-50 border-emerald-100 text-emerald-850 p-4'
                : 'bg-indigo-50 border-indigo-100 text-indigo-950 p-4'
            }`}
          >
            {feedbackMsg.type === 'warning' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            ) : feedbackMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            ) : (
              <Info className="w-4.5 h-4.5 shrink-0 text-indigo-650" />
            )}
            <span className="font-sans font-medium">{feedbackMsg.text}</span>
            <button 
              onClick={() => setFeedbackMsg(null)} 
              className="font-bold underline cursor-pointer text-[10px] hover:opacity-80 shrink-0 ml-2"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN LAYOUT WRAPPER */}
      <motion.main 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6"
      >
        
        {/* MOBILE RESPONSIVE NAVIGATION TABS (visible only on mobile/tablet) */}
        <div className="block lg:hidden bg-slate-100 p-1 rounded-xl border border-slate-200 relative select-none">
          <div className="grid grid-cols-3 gap-1 relative z-0">
            <button
              onClick={() => setActiveMobileTab('info')}
              className={`relative py-2.5 text-[11px] sm:text-xs font-bold font-sans rounded-lg transition-colors flex flex-col sm:flex-row items-center justify-center gap-1.5 focus:outline-hidden cursor-pointer ${
                activeMobileTab === 'info' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {activeMobileTab === 'info' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-white rounded-md shadow-xs border border-slate-200/40"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Database className="w-3.5 h-3.5" />
              <span>Deals</span>
            </button>
            
            <button
              onClick={() => setActiveMobileTab('analytics')}
              className={`relative py-2.5 text-[11px] sm:text-xs font-bold font-sans rounded-lg transition-colors flex flex-col sm:flex-row items-center justify-center gap-1.5 focus:outline-hidden cursor-pointer ${
                activeMobileTab === 'analytics' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {activeMobileTab === 'analytics' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-white rounded-md shadow-xs border border-slate-200/40"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Activity className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </button>

            <button
              onClick={() => setActiveMobileTab('coaching')}
              className={`relative py-2.5 text-[11px] sm:text-xs font-bold font-sans rounded-lg transition-colors flex flex-col sm:flex-row items-center justify-center gap-1.5 focus:outline-hidden cursor-pointer ${
                activeMobileTab === 'coaching' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {activeMobileTab === 'coaching' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-white rounded-md shadow-xs border border-slate-200/40"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Award className="w-3.5 h-3.5" />
              <span>Coaching</span>
            </button>
          </div>
        </div>

        {/* TOP INTERACTIVE CONTROL MODULE */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch ${
          activeMobileTab === 'info' ? 'grid' : 'hidden lg:grid'
        }`}>
          
          {/* DEALS LIST / SIDEBAR (lg:col-span-4) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <h2 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">
                  Conversations Deck
                </h2>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold font-mono">
                  {calls.length} Loaded
                </span>
              </div>

              {/* Call Selector Buttons */}
              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
                {calls.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-6 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
                    <Database className="w-6 h-6 text-slate-300 mb-2" />
                    <p className="text-xs text-slate-500 font-sans">No calls ingested yet.</p>
                  </div>
                ) : (
                  calls.map((call) => {
                    const isActive = call.id === selectedCallId;
                    const isDemo = call.id.startsWith('demo');
                    return (
                      <button
                        key={call.id}
                        onClick={() => setSelectedCallId(call.id)}
                        className={`w-full text-left p-3 rounded-lg border transition-all text-xs flex items-center justify-between gap-3 ${
                          isActive
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs shadow-indigo-100'
                            : 'bg-slate-50 border-slate-200/60 hover:bg-slate-100/60 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 font-bold truncate">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-mono tracking-wider shrink-0 ${
                              isActive 
                                ? 'bg-indigo-500/50 text-indigo-100' 
                                : isDemo 
                                ? 'bg-slate-100 text-slate-600 border border-slate-200' 
                                : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                            }`}>
                              {isDemo ? 'Archived Audit' : 'Active Ingestion'}
                            </span>
                            <span className="truncate">{call.topic}</span>
                          </div>
                          <div className={`text-[10px] mt-1 flex items-center gap-2 ${
                            isActive ? 'text-indigo-200' : 'text-slate-400'
                          }`}>
                            <span className="truncate font-mono">{call.filename}</span>
                            <span>•</span>
                            <span className="shrink-0">{call.analyzedAt}</span>
                          </div>
                        </div>
                        <div className={`font-mono font-extrabold text-sm px-2 py-1 rounded shrink-0 ${
                          isActive ? 'bg-indigo-500 text-white' : 'bg-slate-200/50 text-slate-800'
                        }`}>
                          {call.coachingCard.coachingScore}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>            <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-[11px] text-slate-400">
              <Database className="w-3.5 h-3.5 text-indigo-600" />
              <span>Select any processed call workspace above to inspect conversational timeline analytics.</span>
            </div>
          </div>

          {/* AUDIO FILE IMPORT ZONE (lg:col-span-8) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">
                Upload New Call Ingestion
              </h2>
              <span className="text-[10px] text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.5 rounded">
                Real-Time AI Coaching
              </span>
            </div>

            {isAnalyzing ? (
              /* ACTIVE LOADER SCREEN DURING INGESTION AND AI ANALYSIS */
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50 border border-dashed border-slate-300 rounded-xl leading-relaxed" id="dashboard-loader">
                <div className="relative mb-4 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
                  <FileAudio className="w-5 h-5 text-indigo-600 absolute" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 font-mono tracking-wider uppercase">
                  Processing: "{progressFileName}"
                </h4>
                
                {/* Dynamically incremented status line to reassure user */}
                <p className="text-xs text-indigo-600 font-medium py-1.5 px-3 bg-indigo-50 border border-indigo-150 rounded-full mt-3 inline-block animate-pulse font-mono uppercase tracking-wider">
                  {loadingSteps[analysisStep]}
                </p>
                <p className="text-[10px] text-slate-400 mt-2 max-w-sm font-sans">
                  Gemini is mapping vocal timelines, speaker layers, and scorecard metrics. This usually takes under 15 seconds.
                </p>
              </div>
            ) : (
              /* DEFAULT INGESTION ZONE WITH DRAG & DROP SUPPORT */
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="flex-1 group relative flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-xl bg-slate-50/50 hover:bg-slate-50 p-6 text-center transition-all cursor-pointer"
              >
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioUpload}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  id="audio-uploader-input"
                />
                
                <div className="w-10 h-10 rounded-full bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center text-indigo-600 mb-3 transition-colors">
                  <Upload className="w-5 h-5" />
                </div>
                
                <p className="text-xs font-bold text-slate-800">
                  Drag & Drop Sales Call Audio
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Supports MP3, WAV, or M4A formats (up to 50MB)
                </p>
                <p className="text-[10px] text-indigo-600 font-semibold bg-indigo-50/70 border border-indigo-100/50 rounded-full px-2.5 py-0.5 mt-3 shrink-0">
                  Click to select file
                </p>
              </div>
            )}

            <div className="mt-3 text-[10px] text-slate-400 leading-relaxed font-sans">
              🔒 File uploads are fully handled on-the-fly and processed secure server-side. No persistent data is shared externally.
            </div>
          </div>

        </div>

        {/* ACTIVE COOPERATIVE FILE SPECIFICATIONS PANEL */}
        {activeCall && (
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm mt-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-400 font-sans">Current Deal:</span>
                  <strong className="text-slate-800 font-bold">{activeCall.topic}</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-400 font-sans">Duration:</span>
                  <span className="text-slate-800 font-bold font-mono">{activeCall.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileAudio className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-400 font-sans">File Ingested:</span>
                  <span className="text-slate-600 font-mono bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded font-semibold">{activeCall.filename}</span>
                </div>
              </div>
              
              <div className="text-xs text-slate-400 text-right font-medium font-mono">
                Processed on <span className="text-slate-600 font-semibold">{activeCall.analyzedAt}</span>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE MIDDLE GRIDS: SENTIMENT PLOT vs REPLICATED TRANSCRIPT */}
        {activeCall ? (
          <motion.div 
            key={`analytics-${selectedCallId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch ${
              activeMobileTab === 'analytics' ? 'grid' : 'hidden lg:grid'
            }`}
          >
            
            {/* Sentiment Timeline (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <SentimentGraph 
                data={activeCall.sentimentTimeline} 
                onTimeClick={handleTimeClick} 
              />
            </div>

            {/* Transcript Dialogue Feed (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <TranscriptViewer 
                transcript={activeCall.transcript} 
                highlightTimestamp={highlightedTime}
              />
            </div>

          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white/50"
          >
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2 font-mono">No Active Transcript</h3>
            <p className="text-slate-500 text-sm max-w-md">
              Please upload a sales call audio file using the module above to begin processing your real-time analytics dashboard.
            </p>
          </motion.div>
        )}

        {/* BOTTOM METRICS PANEL: THE COACHING CARD SUMMARY */}
        {activeCall && (
          <motion.div 
            key={`coaching-${selectedCallId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`space-y-4 ${
              activeMobileTab === 'coaching' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="border-b border-slate-200 pb-2">
              <h2 className="text-md font-extrabold text-slate-900 tracking-tight uppercase font-mono">
                AI Sales Coaching Card
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Detailed performance metrics, strengths, and roadmap recommendations evaluated by the system.
              </p>
            </div>
            <CoachingDetailCard card={activeCall.coachingCard} />
          </motion.div>
        )}

      </motion.main>

      {/* PLATFORM BRAND FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-8 px-6 text-center mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-bold flex items-center justify-center gap-1 text-slate-500 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span>Horizon Sales Coaching Agent • Google AI Studio Suite</span>
          </p>
          <p className="text-slate-400 max-w-md mx-auto">
            Providing immediate conversational telemetry analytics using advanced speech-to-text processing and context-aware feedback templates.
          </p>
        </div>
      </footer>

    </div>
  );
}
