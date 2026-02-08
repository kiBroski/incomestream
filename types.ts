export enum Timeframe {
  SHORT_TERM = 'Short Term',
  MID_TERM = 'Mid Term',
  LONG_TERM = 'Long Term',
}

export interface BusinessIdea {
  id: string;
  title: string;
  timeframe: Timeframe;
  difficulty: 'Low' | 'Medium' | 'High' | 'Very High';
  potential: string;
  description: string;
  iconName: string; // Mapping to Lucide icons
  aiRole: string; // How AI helps
}

export interface AiResponseState {
  loading: boolean;
  content: string | null;
  error: string | null;
}