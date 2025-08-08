import { ThemeState } from '../../interfaces/theme.interface.ts';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


const initialState: ThemeState = {
  backgroundColor: '#000000',
  primaryColor: '#000000',
  sectionColor: '#BDE040',
  textColor: '#000000',
  fontFamily: 'Arial',
  fontSize: 14,
}

const themeSlice = createSlice({
  name: 'themeSlice',
  initialState,
  reducers: {
    setBackgroundColor: (state, action:PayloadAction<string>) => {
      state.backgroundColor = action.payload;
    },
    setSectionColor: (state, action:PayloadAction<string>) => {
      state.sectionColor = action.payload;
    },
    setPrimaryColor: (state, action:PayloadAction<string>) => {
      state.primaryColor = action.payload;
    },
    setTextColor: (state, action:PayloadAction<string>) => {
      state.textColor = action.payload;
    },
    setFontFamily: (state, action:PayloadAction<string>) => {
      state.fontFamily = action.payload;
    },
    setFontSize: (state, action:PayloadAction<number>) => {
      state.fontSize = action.payload;
    }
  }
})

export const {
  reducer: themeReducer,
  actions: {
    setBackgroundColor,
    setTextColor,
    setSectionColor,
    setFontFamily,
    setPrimaryColor,
    setFontSize,
  }
} = themeSlice;

export const themeActions = {
  setBackgroundColor,
  setTextColor,
  setSectionColor,
  setFontFamily,
  setPrimaryColor,
  setFontSize,
}
