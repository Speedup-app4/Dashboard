import { addServiceRequest, removeServiceRequest, updateServiceRequest, updateServiceRequestStation } from "@/store/ServiceRequestSlice"
import { store } from "@/store/store"
import { io } from "socket.io-client"

let socket: ReturnType<typeof io> | null = null
let retryInterval: ReturnType<typeof setInterval> | null = null

function startRetry() {
  if (retryInterval) return

  retryInterval = setInterval(() => {
    if (!socket || socket.connected) return
    socket.connect()
  }, 3000)
}

function stopRetry() {
  if (retryInterval) {
    clearInterval(retryInterval)
    retryInterval = null
  }
}

function registerSocketListeners() {
  if (!socket) return

  socket.on("connect", () => stopRetry())

  socket.on("disconnect", () => startRetry())

  socket.on("connect_error", () => startRetry())

  socket.on("request:added", data => store.dispatch(addServiceRequest(data)))

  socket.on("request:updated", data => store.dispatch(updateServiceRequest(data)))

  socket.on("request:completed", data => {
    const id = typeof data === "string" ? data : data._id
    if (id) store.dispatch(removeServiceRequest(id))
  })

  socket.on("request:change_station", data => store.dispatch(updateServiceRequestStation(data)))
}

export async function initSocket() {
  if (socket?.connected) return

  if (!socket) {
    socket = io("https://orderx-vr.orderx.vn", {
      transports: ["websocket"],
      autoConnect: false,
      reconnection: false,
    })

    registerSocketListeners()
  }

  socket.connect()
}

export function disconnectSocket() {
  if (!socket) return

  stopRetry()

  socket.removeAllListeners()
  socket.disconnect()
  socket = null
}
