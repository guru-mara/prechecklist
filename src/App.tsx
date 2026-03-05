import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Circle, 
  TrendingUp, 
  Zap, 
  History, 
  LayoutDashboard, 
  ChevronRight,
  RefreshCcw,
  Save,
  Clock,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Timer,
  Award,
  BarChart3,
  Activity,
  Globe,
  Trash2,
  CheckCircle,
  AlertCircle,
  BrainCircuit
} from 'lucide-react';
import { ChecklistItem, TradeLog } from './types';
import { 
  PRE_CHECKLIST_HTF, 
  PRE_CHECKLIST_LTF, 
  PRE_CHECKLIST_EXECUTION,
  DURING_MANAGEMENT, 
  DURING_MINDSET,
  POST_CHECKLIST 
} from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pre' | 'during' | 'post'>('pre');
  const [preHtf, setPreHtf] = useState<ChecklistItem[]>(PRE_CHECKLIST_HTF);
  const [preLtf, setPreLtf] = useState<ChecklistItem[]>(PRE_CHECKLIST_LTF);
  const [preExec, setPreExec] = useState<ChecklistItem[]>(PRE_CHECKLIST_EXECUTION);
  const [duringMgmt, setDuringMgmt] = useState<ChecklistItem[]>(DURING_MANAGEMENT);
  const [duringMindset, setDuringMindset] = useState<ChecklistItem[]>(DURING_MINDSET);
  const [post, setPost] = useState<ChecklistItem[]>(POST_CHECKLIST);
  const [notes, setNotes] = useState('');
  const [history, setHistory] = useState<TradeLog[]>([]);
  const [sentiment, setSentiment] = useState<'bullish' | 'bearish' | 'neutral'>('neutral');
  const [grade, setGrade] = useState<'A' | 'B' | 'C' | 'D' | 'F'>('A');
  const [tradeTime, setTradeTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer logic
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTradeTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tradeflow_state_v3');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        
        const mergeItems = (savedItems: ChecklistItem[], defaultItems: ChecklistItem[]) => {
          return defaultItems.map(defItem => {
            const savedItem = savedItems?.find(s => s.id === defItem.id);
            return savedItem ? { ...defItem, completed: savedItem.completed } : defItem;
          });
        };

        if (data.preHtf) setPreHtf(mergeItems(data.preHtf, PRE_CHECKLIST_HTF));
        if (data.preLtf) setPreLtf(mergeItems(data.preLtf, PRE_CHECKLIST_LTF));
        if (data.preExec) setPreExec(mergeItems(data.preExec, PRE_CHECKLIST_EXECUTION));
        if (data.duringMgmt) setDuringMgmt(mergeItems(data.duringMgmt, DURING_MANAGEMENT));
        if (data.duringMindset) setDuringMindset(mergeItems(data.duringMindset, DURING_MINDSET));
        if (data.post) setPost(mergeItems(data.post, POST_CHECKLIST));
        
        if (data.notes) setNotes(data.notes);
        if (data.history) setHistory(data.history);
        if (data.sentiment) setSentiment(data.sentiment);
        if (data.tradeTime) setTradeTime(data.tradeTime);
        if (data.grade) setGrade(data.grade);
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const state = { preHtf, preLtf, preExec, duringMgmt, duringMindset, post, notes, history, sentiment, tradeTime, grade };
    localStorage.setItem('tradeflow_state_v3', JSON.stringify(state));
  }, [preHtf, preLtf, preExec, duringMgmt, duringMindset, post, notes, history, sentiment, tradeTime, grade]);

  const resetState = () => {
    if (confirm("Are you sure you want to reset all progress?")) {
      setPreHtf(PRE_CHECKLIST_HTF);
      setPreLtf(PRE_CHECKLIST_LTF);
      setPreExec(PRE_CHECKLIST_EXECUTION);
      setDuringMgmt(DURING_MANAGEMENT);
      setDuringMindset(DURING_MINDSET);
      setPost(POST_CHECKLIST);
      setNotes('');
      setSentiment('neutral');
      setTradeTime(0);
      setIsTimerRunning(false);
      setGrade('A');
    }
  };

  const completeSession = (outcome: 'win' | 'loss' | 'breakeven') => {
    const newLog: TradeLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      risk: 1, // Default 1% as per instructions
      notes,
      outcome,
      grade,
      sentiment
    };

    const newHistory = [newLog, ...history].slice(0, 50);
    setHistory(newHistory);
    
    // Reset Checklist
    setPreHtf(PRE_CHECKLIST_HTF);
    setPreLtf(PRE_CHECKLIST_LTF);
    setPreExec(PRE_CHECKLIST_EXECUTION);
    setDuringMgmt(DURING_MANAGEMENT);
    setDuringMindset(DURING_MINDSET);
    setPost(POST_CHECKLIST);
    setNotes('');
    setSentiment('neutral');
    setTradeTime(0);
    setIsTimerRunning(false);
    setGrade('A');
    setActiveTab('pre');

    alert(`Session Completed! Trade logged as ${outcome.toUpperCase()}.`);
  };

  const toggleItem = (id: string, section: 'htf' | 'ltf' | 'exec' | 'mgmt' | 'mind' | 'post') => {
    const updater = (items: ChecklistItem[]) => 
      items.map(item => item.id === id ? { ...item, completed: !item.completed } : item);

    if (section === 'htf') setPreHtf(updater);
    if (section === 'ltf') setPreLtf(updater);
    if (section === 'exec') setPreExec(updater);
    if (section === 'mgmt') setDuringMgmt(updater);
    if (section === 'mind') setDuringMindset(updater);
    if (section === 'post') setPost(updater);
  };

  const calculateProgress = (items: ChecklistItem[]) => {
    if (items.length === 0) return 0;
    const completed = items.filter(i => i.completed).length;
    return Math.round((completed / items.length) * 100);
  };

  const totalPreProgress = calculateProgress([...preHtf, ...preLtf, ...preExec]);
  const duringProgress = calculateProgress([...duringMgmt, ...duringMindset]);
  const postProgress = calculateProgress(post);

  const getCurrentSession = () => {
    const hour = new Date().getUTCHours();
    if (hour >= 8 && hour < 16) return { name: 'London', color: 'text-blue-400', bg: 'bg-blue-500/10' };
    if (hour >= 13 && hour < 21) return { name: 'New York', color: 'text-emerald-400', bg: 'bg-emerald-500/10' };
    if (hour >= 0 && hour < 8) return { name: 'Tokyo', color: 'text-red-400', bg: 'bg-red-500/10' };
    return { name: 'Overnight', color: 'text-zinc-500', bg: 'bg-zinc-500/10' };
  };

  const session = getCurrentSession();

  return (
    <div className="min-h-screen bg-[#050506] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Sidebar - Desktop Only */}
      <aside className="fixed left-0 top-0 bottom-0 w-72 bg-zinc-900/50 border-r border-zinc-800 hidden xl:flex flex-col p-6 z-40">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Activity className="w-6 h-6 text-zinc-900" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">TradeFlow <span className="text-emerald-500">OS</span></h1>
            <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">v3.0 Production</p>
          </div>
        </div>

        <div className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="space-y-4">
            <h2 className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold flex items-center gap-2">
              <BarChart3 className="w-3 h-3" /> Performance
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <StatCard label="Total Trades" value={history.length} />
              <StatCard 
                label="Win Rate" 
                value={history.length > 0 ? `${Math.round((history.filter(h => h.outcome === 'win').length / history.length) * 100)}%` : '0%'} 
              />
              <StatCard 
                label="Avg Grade" 
                value={history.length > 0 ? history[0].grade : 'N/A'} 
              />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold flex items-center gap-2">
              <History className="w-3 h-3" /> Recent Logs
            </h2>
            <div className="space-y-2">
              {history.length === 0 ? (
                <p className="text-[11px] text-zinc-600 italic">No history recorded.</p>
              ) : (
                history.slice(0, 8).map(log => (
                  <div key={log.id} className="p-3 bg-zinc-800/30 border border-zinc-800/50 rounded-xl flex items-center justify-between group hover:bg-zinc-800/50 transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-1 rounded-full ${
                        log.outcome === 'win' ? 'bg-emerald-500' : 
                        log.outcome === 'loss' ? 'bg-red-500' : 'bg-zinc-500'
                      }`} />
                      <div>
                        <p className="text-[10px] font-medium text-zinc-400">{log.date.split(',')[0]}</p>
                        <p className="text-[9px] text-zinc-600 uppercase font-bold">Grade {log.grade}</p>
                      </div>
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      log.outcome === 'win' ? 'text-emerald-500 bg-emerald-500/10' : 
                      log.outcome === 'loss' ? 'text-red-500 bg-red-500/10' : 
                      'text-zinc-500 bg-zinc-500/10'
                    }`}>
                      {log.outcome[0].toUpperCase()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-800 mt-6">
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <p className="text-[10px] text-emerald-500 uppercase tracking-widest font-bold mb-2">Trader's Mindset</p>
            <p className="text-[11px] text-zinc-400 italic leading-relaxed">
              "The goal of a successful trader is to make the best trades. Money is secondary."
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="xl:ml-72 min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-zinc-800 bg-zinc-900/30 backdrop-blur-xl sticky top-0 z-30 px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Current Session</span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${session.color.replace('text', 'bg')} animate-pulse`} />
                <span className={`text-sm font-bold ${session.color}`}>{session.name} Market</span>
              </div>
            </div>
            <div className="h-8 w-px bg-zinc-800 hidden sm:block" />
            <div className="hidden sm:flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Trade Duration</span>
              <div className="flex items-center gap-2">
                <Timer className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-sm font-mono font-bold text-zinc-200">{formatTime(tradeTime)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={resetState}
              className="p-2.5 bg-zinc-800/50 hover:bg-red-500/10 text-zinc-400 hover:text-red-500 rounded-xl transition-all border border-zinc-800 hover:border-red-500/20"
              title="Reset Session"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all border ${
                isTimerRunning 
                ? 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20' 
                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${isTimerRunning ? 'fill-current' : ''}`} />
              {isTimerRunning ? 'Stop Timer' : 'Start Timer'}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
          {/* Tabs */}
          <div className="flex gap-2 p-1.5 bg-zinc-900/50 rounded-2xl border border-zinc-800 mb-10">
            <TabButton 
              active={activeTab === 'pre'} 
              onClick={() => setActiveTab('pre')} 
              icon={<LayoutDashboard className="w-4 h-4" />}
              label="Pre-Trade"
              progress={totalPreProgress}
            />
            <TabButton 
              active={activeTab === 'during'} 
              onClick={() => setActiveTab('during')} 
              icon={<Zap className="w-4 h-4" />}
              label="Execution"
              progress={duringProgress}
            />
            <TabButton 
              active={activeTab === 'post'} 
              onClick={() => setActiveTab('post')} 
              icon={<History className="w-4 h-4" />}
              label="Review"
              progress={postProgress}
            />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'pre' && (
              <motion.div 
                key="pre"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-card p-6 border-zinc-800/50">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-4">Market Sentiment</p>
                    <div className="flex gap-2">
                      <SentimentBtn 
                        active={sentiment === 'bullish'} 
                        onClick={() => setSentiment('bullish')} 
                        icon={<ArrowUpRight className="w-4 h-4" />} 
                        label="Bullish" 
                        color="emerald" 
                      />
                      <SentimentBtn 
                        active={sentiment === 'neutral'} 
                        onClick={() => setSentiment('neutral')} 
                        icon={<Minus className="w-4 h-4" />} 
                        label="Neutral" 
                        color="zinc" 
                      />
                      <SentimentBtn 
                        active={sentiment === 'bearish'} 
                        onClick={() => setSentiment('bearish')} 
                        icon={<ArrowDownRight className="w-4 h-4" />} 
                        label="Bearish" 
                        color="red" 
                      />
                    </div>
                  </div>
                  <div className="glass-card p-6 border-zinc-800/50 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2">
                      <BrainCircuit className="w-5 h-5 text-emerald-500" />
                      <h3 className="text-xs font-bold uppercase tracking-widest">Analysis Mode</h3>
                    </div>
                    <p className="text-[11px] text-zinc-500">Ensure HTF alignment before seeking LTF entries. Patience is your edge.</p>
                  </div>
                </div>

                <Section title="HTF Analysis" color="emerald" items={preHtf} onToggle={(id) => toggleItem(id, 'htf')} />
                <Section title="LTF Analysis" color="blue" items={preLtf} onToggle={(id) => toggleItem(id, 'ltf')} />
                <Section title="Execution Plan" color="amber" items={preExec} onToggle={(id) => toggleItem(id, 'exec')} />
              </motion.div>
            )}

            {activeTab === 'during' && (
              <motion.div 
                key="during"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-1">Management Protocol</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      TP 1 at first BOS. Close <span className="text-zinc-100 font-bold">90%</span>. Move SL to <span className="text-zinc-100 font-bold">BE</span>. No exceptions.
                    </p>
                  </div>
                </div>

                <Section title="Trade Management" color="emerald" items={duringMgmt} onToggle={(id) => toggleItem(id, 'mgmt')} showCounter />
                <Section title="Mindset & Discipline" color="amber" items={duringMindset} onToggle={(id) => toggleItem(id, 'mind')} showCounter />
              </motion.div>
            )}

            {activeTab === 'post' && (
              <motion.div 
                key="post"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-10"
              >
                <Section title="Post-Trade Review" color="purple" items={post} onToggle={(id) => toggleItem(id, 'post')} />

                <div className="glass-card p-6 border-zinc-800/50">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-4">Discipline Grade</p>
                  <div className="flex gap-2">
                    {(['A', 'B', 'C', 'D', 'F'] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => setGrade(g)}
                        className={`flex-1 py-4 rounded-xl font-bold transition-all border ${
                          grade === g 
                          ? 'bg-emerald-500 text-zinc-900 border-emerald-400 shadow-lg shadow-emerald-500/20' 
                          : 'bg-zinc-800/50 text-zinc-500 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold ml-1">Trade Journal & Lessons</p>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe the trade execution, your emotions, and what you learned..."
                    className="w-full h-40 bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-all resize-none placeholder:text-zinc-700"
                  />
                </div>

                <div className="pt-6 border-t border-zinc-800">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-6 text-center">Complete Session & Start Fresh</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button 
                      onClick={() => completeSession('win')}
                      className="group relative py-5 bg-emerald-500 hover:bg-emerald-400 text-zinc-900 font-bold rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex flex-col items-center gap-2 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <ArrowUpRight className="w-6 h-6 relative z-10" />
                      <span className="text-[10px] uppercase tracking-widest relative z-10">Log Win</span>
                    </button>
                    <button 
                      onClick={() => completeSession('breakeven')}
                      className="group relative py-5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-2xl transition-all border border-zinc-700 flex flex-col items-center gap-2 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <Minus className="w-6 h-6 relative z-10" />
                      <span className="text-[10px] uppercase tracking-widest relative z-10">Log BE</span>
                    </button>
                    <button 
                      onClick={() => completeSession('loss')}
                      className="group relative py-5 bg-red-500 hover:bg-red-400 text-zinc-900 font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 flex flex-col items-center gap-2 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <ArrowDownRight className="w-6 h-6 relative z-10" />
                      <span className="text-[10px] uppercase tracking-widest relative z-10">Log Loss</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="mt-auto py-8 px-10 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-600 text-[9px] uppercase tracking-[0.3em] font-bold">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Operational</span>
            </div>
            <span>Latency: 12ms</span>
          </div>
          <p>© 2026 TradeFlow OS • Precision Trading Environment</p>
        </footer>
      </main>
    </div>
  );
}

function Section({ title, color, items, onToggle, showCounter }: { 
  title: string, 
  color: 'emerald' | 'blue' | 'amber' | 'purple',
  items: ChecklistItem[],
  onToggle: (id: string) => void,
  showCounter?: boolean
}) {
  const colorMap = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500',
    purple: 'bg-purple-500'
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-1 h-5 ${colorMap[color]} rounded-full`} />
          <h2 className="text-base font-bold tracking-tight text-zinc-200">{title}</h2>
        </div>
        {showCounter && (
          <span className="text-[9px] font-mono font-bold px-2 py-1 bg-zinc-900 rounded-lg border border-zinc-800 text-zinc-500">
            {items.filter(i => i.completed).length}/{items.length}
          </span>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map(item => (
          <CheckItem 
            key={item.id} 
            item={item} 
            onToggle={() => onToggle(item.id)} 
          />
        ))}
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="bg-zinc-800/20 border border-zinc-800/50 p-4 rounded-2xl">
      <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-1">{label}</p>
      <p className="text-lg font-bold text-zinc-200">{value}</p>
    </div>
  );
}

function SentimentBtn({ active, onClick, icon, label, color }: { 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode, 
  label: string,
  color: 'emerald' | 'zinc' | 'red'
}) {
  const colors = {
    emerald: active ? 'bg-emerald-500 text-zinc-900 border-emerald-400 shadow-lg shadow-emerald-500/20' : 'text-zinc-500 border-zinc-800 hover:border-emerald-500/30',
    zinc: active ? 'bg-zinc-100 text-zinc-900 border-zinc-200 shadow-lg shadow-zinc-100/20' : 'text-zinc-500 border-zinc-800 hover:border-zinc-500/30',
    red: active ? 'bg-red-500 text-zinc-900 border-red-400 shadow-lg shadow-red-500/20' : 'text-zinc-500 border-zinc-800 hover:border-red-500/30'
  };

  return (
    <button 
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all font-bold text-[10px] uppercase tracking-tighter ${colors[color]}`}
    >
      {icon}
      {label}
    </button>
  );
}

const TabButton: React.FC<{ 
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  progress: number;
}> = ({ active, onClick, icon, label, progress }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-1.5 py-4 px-2 rounded-xl transition-all relative overflow-hidden ${
        active ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <div className="w-full max-w-[60px] h-1 bg-zinc-900 rounded-full mt-1 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full ${active ? 'bg-emerald-500' : 'bg-zinc-700'}`}
        />
      </div>
      {progress === 100 && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2"
        >
          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
        </motion.div>
      )}
    </button>
  );
}

const CheckItem: React.FC<{ item: ChecklistItem; onToggle: () => void }> = ({ item, onToggle }) => {
  return (
    <div 
      onClick={onToggle}
      className={`p-4 flex items-center gap-4 cursor-pointer transition-all group relative overflow-hidden rounded-2xl border ${
        item.completed 
        ? 'bg-emerald-500/[0.02] border-emerald-500/20 shadow-inner' 
        : 'bg-zinc-900/20 border-zinc-800 hover:bg-zinc-800/40 hover:border-zinc-700'
      }`}
    >
      <div className={`flex-shrink-0 transition-all duration-300 ${item.completed ? 'text-emerald-500 scale-110' : 'text-zinc-700 group-hover:text-zinc-500'}`}>
        {item.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
      </div>
      <div className="flex-1">
        <p className={`text-xs font-medium transition-all duration-300 ${item.completed ? 'text-zinc-500 line-through' : 'text-zinc-300'}`}>
          {item.label}
        </p>
      </div>
      <ChevronRight className={`w-3.5 h-3.5 transition-all ${item.completed ? 'opacity-0' : 'opacity-0 group-hover:opacity-100 text-zinc-600'}`} />
    </div>
  );
}
