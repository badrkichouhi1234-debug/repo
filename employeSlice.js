import { createSlice } from "@reduxjs/toolkit";

const employeSlice = createSlice({
  name: "employe",
  initialState: {
    list: [],
  },
  reducers: {
    ajouter: (state, action) => {
      state.list.push({ id: Date.now(), ...action.payload });
    },
    modifier: (state, action) => {
      const { id, data } = action.payload;
      const index = state.list.findIndex((e) => e.id === id);
      if (index !== -1) state.list[index] = { ...state.list[index], ...data };
    },
    supprimer: (state, action) => {
      state.list = state.list.filter((e) => e.id !== action.payload);
    },
  },
});

export const { ajouter, modifier, supprimer } = employeSlice.actions;
export default employeSlice.reducer;
