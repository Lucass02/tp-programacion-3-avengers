export interface HistoryItemApi {
  attemptId: string;
  status: string;
  createdAt: string;
  completedAt: string | null;
  spendingStrategyCode: string;
  outcomeCode: string;
  endingCode: string;
  terminalReasonCode: string | null;
  opponentFinalistId: string;
  opponentFinalistName: string;
  endingSummary: string;
}

export interface HistoryApi {
  teamId: string;
  language: string;
  items: HistoryItemApi[];
}

export interface HistoryItemModel {
  attemptId: string;
  createdAt: string;
  completedAt: string | null;
  strategyCode: string;
  outcomeCode: string;
  endingCode: string;
  opponentId: string;
  opponentName: string;
  endingSummary: string;
  victory: boolean;
}

export interface HistoryModel {
  teamId: string;
  language: string;
  totalAttempts: number;
  victories: number;
  defeats: number;
  items: HistoryItemModel[];
}