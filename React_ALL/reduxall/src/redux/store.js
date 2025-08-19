import { configureStore, current } from '@reduxjs/toolkit'
import counterReducer from "./counter/counterSlice"
export const store = configureStore({
  reducer: {
    counter:counterReducer,
  },
})