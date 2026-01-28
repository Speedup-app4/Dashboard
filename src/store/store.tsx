import { configureStore } from "@reduxjs/toolkit"
import serviceRequestReducer from "./ServiceRequestSlice"
import stationReducer from "./StationSlice"
import tableReducer from "./TableSlice"
import uiReducer from "./UISlice"

export const store = configureStore({
  reducer: {
    station: stationReducer,
    table: tableReducer,
    serviceRequest: serviceRequestReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
