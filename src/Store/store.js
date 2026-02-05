import { configureStore } from "@reduxjs/toolkit";
import financeReducer from "./expenseSlice";

export const store = configureStore({
  reducer: { finance: financeReducer },
});

store.subscribe(() => {
  localStorage.setItem("finance", JSON.stringify(store.getState().finance));
});
