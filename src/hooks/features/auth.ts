import { createSlice } from "@reduxjs/toolkit";

interface InitialStateType {
  token: string;
}

const initialState: InitialStateType = { token: "" };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
});

export const {} = authSlice.actions;
export default authSlice;
