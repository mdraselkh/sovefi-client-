import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  role: string;
  email: string;
  fullName?:string;

}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
}


const storedUser: User | null =
  typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;

const initialState: UserState = {
  user: storedUser, 
  isAuthenticated: !!storedUser,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(action.payload)); 
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user"); 
      localStorage.removeItem("accessToken"); 
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem("user", JSON.stringify(state.user)); 
      }
    },
  },
});

export const { login, logout, updateUser } = userSlice.actions;

export default userSlice.reducer;
