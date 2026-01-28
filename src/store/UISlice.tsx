import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { store } from "./store"

interface UIState {
  globalLoading: boolean
  loadingText?: string
}

const initialState: UIState = {
  globalLoading: false,
  loadingText: undefined,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    showGlobalLoading: (state, action: PayloadAction<string | undefined>) => {
      state.globalLoading = true
      state.loadingText = action.payload
    },
    hideGlobalLoading: state => {
      state.globalLoading = false
      state.loadingText = undefined
    },
  },
})

export const { showGlobalLoading, hideGlobalLoading } = uiSlice.actions

export default uiSlice.reducer

export const setGlobalLoading = (text?: string) => store.dispatch(showGlobalLoading(text))

export const clearGlobalLoading = () => store.dispatch(hideGlobalLoading())
