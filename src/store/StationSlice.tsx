import type { Station } from "@/api/StationAPI"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface StationState {
  stations: Station[]
}

const initialState: StationState = {
  stations: [],
}

const stationSlice = createSlice({
  name: "station",
  initialState,
  reducers: {
    setStations: (state, action: PayloadAction<Station[]>) => {
      state.stations = action.payload
    },
  },
})

export const { setStations } = stationSlice.actions
export default stationSlice.reducer
