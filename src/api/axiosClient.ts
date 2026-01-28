import axios, { AxiosError } from "axios"

export type APIResponse<T> = {
  Code: number
  Message: string
  Data: T
}

export const axiosClient = axios.create({
  baseURL: "https://orderx-vr.orderx.vn",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
})

axiosClient.interceptors.request.use(config => {
  const queryString = config.params ? new URLSearchParams(config.params).toString() : ""

  const path = queryString ? `${config.url}?${queryString}` : config.url

  console.log(`${config.method?.toUpperCase()} ${config.baseURL}${path}`)

  if (config.data) {
    console.log("\n------------------------------\n")
    console.log(JSON.stringify(config.data, null, 2))
    console.log("\n------------------------------\n")
  }

  return config
})

axiosClient.interceptors.response.use(
  response => response,
  (error: AxiosError<any>) => {
    if (error.response?.data?.Code !== undefined) return Promise.reject(error.response.data)

    const fallbackError: APIResponse<null> = {
      Code: -1,
      Message: error.message || "Network error",
      Data: null,
    }

    return Promise.reject(fallbackError)
  }
)
