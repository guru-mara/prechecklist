import { ChecklistItem } from './types';

export const PRE_CHECKLIST_HTF: ChecklistItem[] = [
  { id: 'htf-push', label: 'Identify the main push', completed: false, category: 'htf' },
  { id: 'htf-poi', label: 'Identify valid POI (Dec, Ext, Weak)', completed: false, category: 'htf' },
  { id: 'htf-label', label: 'Label the chart correctly', completed: false, category: 'htf' },
  { id: 'htf-bos', label: 'Identify BOS & Who\'s in control', completed: false, category: 'htf' },
];

export const PRE_CHECKLIST_LTF: ChecklistItem[] = [
  { id: 'ltf-push', label: 'Identify main push (LTF)', completed: false, category: 'ltf' },
  { id: 'ltf-pois', label: 'Identify POIs, BOS & Inducement (Bigger candles)', completed: false, category: 'ltf' },
  { id: 'ltf-control', label: 'Identify who\'s in control (Bigger candles)', completed: false, category: 'ltf' },
  { id: 'ltf-direction', label: 'Intrasession direction (Candle BOS)', completed: false, category: 'ltf' },
  { id: 'ltf-smt', label: 'SMT check (Mitigated Dec POIs)', completed: false, category: 'ltf' },
  { id: 'ltf-mss', label: 'Market Structure Shift / HTF Alignment', completed: false, category: 'ltf' },
  { id: 'ltf-key-time', label: 'Is in Key Time?', completed: false, category: 'ltf' },
];

export const PRE_CHECKLIST_EXECUTION: ChecklistItem[] = [
  { id: 'exec-model', label: 'Entry Model: BOS & Mitigation in trend', completed: false, category: 'execution' },
  { id: 'exec-sl', label: 'SL predefined (1% Risk)', completed: false, category: 'execution' },
  { id: 'exec-tp1', label: 'TP1 at BOS (Close 90% + BE)', completed: false, category: 'execution' },
];

export const DURING_MANAGEMENT: ChecklistItem[] = [
  { id: 'mgmt-entry', label: 'Entry executed at planned level', completed: false, category: 'during' },
  { id: 'mgmt-sl', label: 'Stop loss order placed', completed: false, category: 'during' },
  { id: 'mgmt-tp1', label: 'TP1 hit - partials taken', completed: false, category: 'during' },
  { id: 'mgmt-be', label: 'Stop moved to breakeven', completed: false, category: 'during' },
  { id: 'mgmt-tp2', label: 'TP2 hit - more partials', completed: false, category: 'during' },
  { id: 'mgmt-invalid', label: 'Monitoring for invalidation signals', completed: false, category: 'during' },
  { id: 'mgmt-revenge', label: 'No revenge trading if stopped out', completed: false, category: 'during' },
];

export const DURING_MINDSET: ChecklistItem[] = [
  { id: 'mind-plan', label: 'Following the plan, not emotions', completed: false, category: 'mindset' },
  { id: 'mind-leverage', label: 'Not over-leveraged', completed: false, category: 'mindset' },
  { id: 'mind-risk', label: 'Accepting the risk', completed: false, category: 'mindset' },
];

export const POST_CHECKLIST: ChecklistItem[] = [
  { id: 'post-execution', label: 'Review execution quality', completed: false, category: 'post' },
  { id: 'post-emotions', label: 'Log emotional state', completed: false, category: 'post' },
  { id: 'post-screenshot', label: 'Take chart screenshots', completed: false, category: 'post' },
  { id: 'post-lessons', label: 'Note key lessons learned', completed: false, category: 'post' },
  { id: 'post-grade', label: 'Grade the trade discipline', completed: false, category: 'post' },
];
