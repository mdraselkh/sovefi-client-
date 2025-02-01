import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

interface User {
  id: string;
  role: string;
  email: string;
  fullName?: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  userRole: string | null;
  accessToken: string | null;
}

const storedToken = typeof window !== "undefined" ? Cookies.get("accessToken") : null;
const storedUser = typeof window !== "undefined" ? JSON.parse(Cookies.get("user") || "null") : null;

const initialState: UserState = {
  user: storedUser,
  isAuthenticated: !!storedToken, 
  userRole: storedUser?.role || null,
  accessToken: storedToken || null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ token: string; user: User }>) {
      state.accessToken = action.payload.token;
      state.user = action.payload.user;
      state.userRole = action.payload.user.role;
      state.isAuthenticated = true;

      // Set token, user data, and userRole in cookies
      Cookies.set("accessToken", action.payload.token, { expires: 1, path: "/" });
      Cookies.set("user", JSON.stringify(action.payload.user), { expires: 1, path: "/" });
      Cookies.set("userRole", action.payload.user.role, { expires: 1, path: "/" });
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.userRole = action.payload.role;

      // Set updated user data and userRole in cookies
      Cookies.set("user", JSON.stringify(action.payload), { expires: 1, path: "/" });
      Cookies.set("userRole", action.payload.role, { expires: 1, path: "/" });
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.userRole = null;
      state.accessToken = null;

      // Remove token, user data, and userRole from cookies
      Cookies.remove("accessToken");
      Cookies.remove("user");
      Cookies.remove("userRole");
    },
  },
});

export const { login, logout, setUser } = userSlice.actions;
export default userSlice.reducer;
