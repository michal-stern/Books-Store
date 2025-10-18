import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  currentUser: any | null;
}

const initialState: UserState = {
  currentUser: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login(state, action: PayloadAction<any>) {
      state.currentUser = action.payload;
    },
    logout(state) {
      state.currentUser = null;
    },

  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
