import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: { userType: "admin" as "admin" | "user" },
  reducers: {
    toggleUserType: (state) => {
      state.userType = state.userType === "admin" ? "user" : "admin";
    },
  },
});

export const { toggleUserType } = userSlice.actions;
export default userSlice.reducer;
