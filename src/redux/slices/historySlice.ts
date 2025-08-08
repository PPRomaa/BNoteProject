import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { HistoryInterface, HistoryItem } from '../../interfaces/history.interface.ts';


const initialState: HistoryInterface = {
  history: [],
  recent: [],
}

const historySlice = createSlice({
  name: 'historySlice',
  initialState,
  reducers: {
    saveToStack: (state, action) => {
      state.history.unshift(action.payload);
    },
    saveToRecent: (state, action) => {
      state.recent.unshift(action.payload);
    },
    deleteRecentItem: (state, action) => {
      state.recent = state.recent.filter((item) => item.id !== action.payload);
    },
    deleteHistoryItem: (state, action) => {
      state.history = state.history.filter((item) => item.id !== action.payload);
      state.recent = state.recent.filter((item) => item.id !== action.payload);
    },
    editRecentItem: (state, action) => {
      const { id, newText } = action.payload;
      const recentTarget = state.recent.find((item) => item.id === id);
      const historyTarget = state.history.find((item) => item.id === id);
      if (recentTarget && historyTarget) {
        recentTarget.text = newText;
        historyTarget.text = newText;
      }
    },
    reorderItems: (state, action: PayloadAction<HistoryItem[]>) => {
      state.recent = [...action.payload];
    }
  },
})

export const {
  reducer: historyReducer,
  actions: {
    saveToStack,
    saveToRecent,
    deleteRecentItem,
    deleteHistoryItem,
    editRecentItem,
    reorderItems
  }
} = historySlice;

export const historyActions = {
  saveToStack,
  saveToRecent,
  deleteRecentItem,
  deleteHistoryItem,
  editRecentItem,
  reorderItems
}
