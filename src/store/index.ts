import { configureStore } from "@reduxjs/toolkit";
import charactersReducer from "../store/characterSlice";
import userReducer from "../store/userSlice";

export const store = configureStore({
  reducer: {
    characters: charactersReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;