import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Severity = "success" | "info" | "warning" | "error";

interface InitState {
  notifyMessage: string;
  severity: Severity;
}

const initialState: InitState = {
  notifyMessage: "",
  severity: "info",
};

export const notifySlice = createSlice({
  name: "notify",
  initialState,
  reducers: {
    setNotifyMessage: (state, action: PayloadAction<InitState>) => {
      state.notifyMessage = action.payload.notifyMessage;
      state.severity = action.payload.severity;
    },
  },
});

export const { setNotifyMessage } = notifySlice.actions;
export default notifySlice.reducer;
