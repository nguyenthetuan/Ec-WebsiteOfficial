import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FCMNotificationPayload {
  id: string;
  title: string;
  body: string;
  data?: {
    type?: string;
    warehouseItemId?: string;
    amount?: string;
    paymentLink?: string;
    orderCode?: string;
    [key: string]: string | undefined;
  };
  receivedAt: string;
  read: boolean;
}

interface FCMState {
  notifications: FCMNotificationPayload[];
}

const initialState: FCMState = {
  notifications: [],
};

const MAX_NOTIFICATIONS = 20;

const fcmSlice = createSlice({
  name: "fcm",
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<FCMNotificationPayload>) => {
      console.log("action.payload", action.payload);
      state.notifications.unshift(action.payload);
      if (state.notifications.length > MAX_NOTIFICATIONS) {
        state.notifications = state.notifications.slice(0, MAX_NOTIFICATIONS);
      }
    },
    setNotifications: (
      state,
      action: PayloadAction<FCMNotificationPayload[]>
    ) => {
      state.notifications = action.payload.slice(0, MAX_NOTIFICATIONS);
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.map((item) =>
        item.id === action.payload ? { ...item, read: true } : item
      );
    },
    markAllNotificationsRead: (state) => {
      state.notifications = state.notifications.map((item) => ({
        ...item,
        read: true,
      }));
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
  },
});

export const {
  addNotification,
  setNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  clearNotifications,
} = fcmSlice.actions;
export default fcmSlice.reducer;

