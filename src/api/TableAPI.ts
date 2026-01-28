import { axiosClient } from "./axiosClient"
import { http } from "./http"
import type { Station } from "./StationAPI"

export interface Table {
  _id: string
  tableNum: number
  station: Station
  createdAt: string
  updatedAt: string
  isActive: boolean
}

const BASE_PATH = "/api/v1/table"

export const TableAPI = {
  getAll: async () => http.get<Table[]>(BASE_PATH),

  createTable: async (tableNum: number, stationNum: number) =>
    axiosClient.post(BASE_PATH, [
      {
        tableNum,
        stationNum,
      },
    ]),

  updateTables: async (tables: { tableNum: number; stationNum?: number; isActive?: boolean }[]) => axiosClient.put(`${BASE_PATH}`, tables),
}
