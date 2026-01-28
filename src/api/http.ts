import { axiosClient, type APIResponse } from "./axiosClient"

const SUCCESS_CODE = 100

function unwrap<T>(res: APIResponse<T>): T {
  if (res.Code !== SUCCESS_CODE) throw res

  return res.Data
}

export const http = {
  async get<T>(url: string, params?: any): Promise<T> {
    const res = await axiosClient.get<APIResponse<T>>(url, { params })
    return unwrap(res.data)
  },

  async post<T>(url: string, body?: any): Promise<T> {
    const res = await axiosClient.post<APIResponse<T>>(url, body)
    return unwrap(res.data)
  },

  async put<T>(url: string, body?: any): Promise<T> {
    const res = await axiosClient.put<APIResponse<T>>(url, body)
    return unwrap(res.data)
  },

  async delete<T>(url: string): Promise<T> {
    const res = await axiosClient.delete<APIResponse<T>>(url)
    return unwrap(res.data)
  },
}
