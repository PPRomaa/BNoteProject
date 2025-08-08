export interface HistoryItem {
  id: string,
  text: string,
}

export interface HistoryInterface {
  history: HistoryItem[];
  recent: HistoryItem[];
}
