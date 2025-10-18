import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import cartReducer from "./cartSlice";
import messageReducer from './messageSlice';


export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    message: messageReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



