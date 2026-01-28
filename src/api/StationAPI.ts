import { http } from "./http"

export interface Station {
  _id: string
  stationNum: number
  stationName: string
  createdAt: string
  updatedAt: string
  isActive: boolean
}

const BASE_PATH = "/api/v1/station"

export const StationAPI = {
  getAll: async () => http.get<Station[]>(BASE_PATH),

  createStation: async ({ stationNum, stationName }: { stationNum: number; stationName: string }) =>
    http.post<Station>(BASE_PATH, {
      stationNum,
      stationName,
    }),

  updateStation: async (stations: { stationNum: number; stationName?: string; isActive?: boolean }[]) => http.put<Station>(`${BASE_PATH}`, stations),
}
