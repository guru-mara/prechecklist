export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  category: 'htf' | 'ltf' | 'execution' | 'during' | 'mindset' | 'post';
}

export interface ChecklistSection {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export interface TradeLog {
  id: string;
  date: string;
  risk: number;
  notes: string;
  outcome: 'win' | 'loss' | 'breakeven' | 'pending';
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  sentiment: 'bullish' | 'bearish' | 'neutral';
}

export interface TradeState {
  pre: ChecklistItem[];
  during: ChecklistItem[];
  post: ChecklistItem[];
  riskPercent: number;
  notes: string;
}
