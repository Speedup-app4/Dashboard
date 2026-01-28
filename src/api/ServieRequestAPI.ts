import { axiosClient } from "./axiosClient"
import { http } from "./http"

export type ServiceStatus = "CLEAN" | "ORDER" | "PAYMENT"

export interface ServiceRequest {
  _id: string
  tableNum: number
  stationNum: number
  serviceStatus: ServiceStatus[]
  requestCount: number
  isCompleted: boolean
  createdAt: string
  updatedAt: string
  isActive: boolean
}

const BASE_PATH = "/api/v1/service-request"

export const ServiceRequestAPI = {
  get: async ({ stationNum, isCompleted }: { stationNum?: number; isCompleted?: boolean }) => http.get<ServiceRequest[]>(BASE_PATH, { stationNum, isCompleted }),

  createServiceRequest: async (tableNum: number) =>
    axiosClient.post(BASE_PATH, {
      tableNum,
    }),

  updateServiceRequest: async ({ tableNum, serviceStatus }: { tableNum: number; serviceStatus: string }) =>
    axiosClient.put(`${BASE_PATH}`, {
      tableNum,
      serviceStatus,
    }),

  changeStation: async ({ tableNum, stationNum }: { tableNum: number; stationNum: number }) =>
    axiosClient.post(`${BASE_PATH}/change`, {
      tableNum,
      stationNum,
    }),

  completeRequest: async (tableNum: number) =>
    axiosClient.post(`${BASE_PATH}/complete`, {
      tableNum,
    }),
}
