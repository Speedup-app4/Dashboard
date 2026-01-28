import type { ServiceRequest } from "@/api/ServieRequestAPI"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface ServiceRequestState {
  serviceRequests: ServiceRequest[]
}

const initialState: ServiceRequestState = {
  serviceRequests: [],
}

const serviceRequestSlice = createSlice({
  name: "serviceRequest",
  initialState,
  reducers: {
    setServiceRequests: (state, action: PayloadAction<ServiceRequest[]>) => {
      state.serviceRequests = action.payload
    },

    addServiceRequest: (state, action: PayloadAction<ServiceRequest>) => {
      const exists = state.serviceRequests.some(r => r._id === action.payload._id)
      if (!exists) {
        state.serviceRequests.unshift(action.payload)
      }
    },

    updateServiceRequest: (state, action: PayloadAction<ServiceRequest>) => {
      const idx = state.serviceRequests.findIndex(r => r._id === action.payload._id)
      if (idx !== -1) {
        state.serviceRequests[idx] = action.payload
      }
    },

    updateServiceRequestStation: (state, action: PayloadAction<{ tableNum: number; stationNum: number }>) => {
      const item = state.serviceRequests.find(r => r.tableNum === action.payload.tableNum)
      if (item) {
        item.stationNum = action.payload.stationNum
      }
    },

    removeServiceRequest: (state, action: PayloadAction<string>) => {
      state.serviceRequests = state.serviceRequests.filter(r => r._id !== action.payload)
    },
  },
})

export const { setServiceRequests, addServiceRequest, updateServiceRequest, updateServiceRequestStation, removeServiceRequest } = serviceRequestSlice.actions

export default serviceRequestSlice.reducer
