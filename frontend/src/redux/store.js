import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import newsSlice from "./newsSlice";

export default configureStore({
  reducer: {
    auth: authSlice,
    news: newsSlice,
  },
});
