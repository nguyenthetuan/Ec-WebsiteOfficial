import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";
import checkoutReducer from "./checkoutSlice";
import notifyReducer from "./notifySlice";
import fcmReducer from "./fcmSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "auth"],
};

const rootReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer,
  checkout: checkoutReducer,
  notify: notifyReducer,
  fcm: fcmReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
