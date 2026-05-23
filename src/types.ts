export interface TranscriptSegment {
  speaker: 'Speaker A (Salesperson)' | 'Speaker B (Prospect)';
  text: string;
  timestamp: string; // e.g. "0:12" or "1:45"
}

export interface SentimentDataPoint {
  timestamp: string; // e.g. "0:30", "1:00"
  salespersonEngagement: number; // 1 to 10
  prospectEngagement: number; // 1 to 10
  note?: string; // a short description of what happened at this point (e.g. "Objection raised")
}

export interface CoachingCard {
  strengths: string[]; // exactly 3 items
  opportunities: string[]; // exactly 3 items
  summary: string;
  coachingScore: number; // out of 100
  talkRatioSales: number; // percentage, e.g. 58
  talkRatioProspect: number; // percentage, e.g. 42
  keyObjection?: string; // key objection raised by customer
  objectionHandlingScore?: number; // 1 to 10
}

export interface SalesAnalysisResult {
  id: string;
  filename: string;
  analyzedAt: string;
  duration: string; // formatted e.g. "4:32"
  topic: string; // product/topic sold
  transcript: TranscriptSegment[];
  sentimentTimeline: SentimentDataPoint[];
  coachingCard: CoachingCard;
}
