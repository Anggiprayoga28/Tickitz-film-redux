// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlices";
import movieReducer from "./slices/movieSlice";
import movieDetailReducer from "./slices/movieDetailSlice";
import orderReducer from "./slices/orderSlice";
import selectedReducer from "./slices/selectedSlice";

import { persistStore, persistReducer, PERSIST, REHYDRATE, REGISTER, FLUSH, PAUSE, PURGE } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage

import { combineReducers } from "redux";

// Gabungkan semua reducer
const rootReducer = combineReducers({
  auth: authReducer,
  movies: movieReducer,
  movieDetails: movieDetailReducer,
  orderDetails: orderReducer,
  selected: selectedReducer
});

// Config redux-persist
const persistConfig = {
  key: "root",
  storage,
  blacklist: ['movies']
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Buat store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: [PERSIST, REHYDRATE, REGISTER, FLUSH, PAUSE, PURGE],// karena redux-persist nyimpan non-serializable
      },
    }),
  devTools: import.meta.env.VITE_ENVIRONMENT === 'development',
});

export const persistor = persistStore(store);

export default { store, persistor };