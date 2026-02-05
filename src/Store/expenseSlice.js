import { createSlice, nanoid } from "@reduxjs/toolkit";

const loadState = () => {
  try {
    const data = localStorage.getItem("finance");
    return data ? JSON.parse(data) : { items: [] };
  } catch {
    return { items: [] };
  }
};

const expensesSlice = createSlice({
  name: "finance",
  initialState: loadState(),
  reducers: {
    addItem: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, amount, type, date }) {
        return {
          payload: {
            id: nanoid(),
            title,
            amount: Number(amount),
            type, // income | expense
            date,
          },
        };
      },
    },
    deleteItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    updateItem(state, action) {
      const index = state.items.findIndex((i) => i.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
  },
});

export const { addItem, deleteItem, updateItem } = expensesSlice.actions;
export default expensesSlice.reducer;
