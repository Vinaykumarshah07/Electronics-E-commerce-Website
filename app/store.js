import {configureStore} from "@reduxjs/toolkit";
import productsApi from "../Services/productsApi.js";
import cartReducer from "./cartSlice.js";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
}); 