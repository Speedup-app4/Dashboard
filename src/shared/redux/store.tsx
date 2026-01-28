import { configureStore } from "@reduxjs/toolkit"
import { listTableReducer } from "./tableSlice"
import settingReducer from "./settingSlice"

export const store = configureStore({
  reducer: {
    listTable: listTableReducer,
    setting: settingReducer,
  },
})

// Hai dòng này cực kỳ quan trọng để lấy Type cho selector
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
