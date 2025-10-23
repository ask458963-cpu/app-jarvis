
export enum Mood {
  Happy = '😊',
  Sad = '😢',
  Productive = '🚀',
  Stressed = '😫',
  Relaxed = '😌',
}

export interface DiaryEntry {
  id: number;
  timestamp: Date;
  text: string;
  mood: Mood;
  tags: string[];
}

export type View = 'diary' | 'editor';

export interface DailyReport {
  summary: string;
  achievements: string[];
  challenges: string[];
  suggestions: string[];
}
