import { createSlice } from "@reduxjs/toolkit";
import { set } from "zod";

interface InitialStateType {
  token: string;
}

const initialState = { token: "" };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, action) => {},
  },
});

export const { setToken } = authSlice.actions;
export default authSlice;
