import { ServiceRequestAPI, type ServiceRequest } from "@/api/ServieRequestAPI"
import { StationAPI } from "@/api/StationAPI"
import RequestCard from "@/components/common/RequestCard"
import { ErrorState } from "@/components/pages/state/ErrorState"
import { LoadingState } from "@/components/pages/state/LoadingState"
import Pageheader from "@/shared/layouts-components/pageheader/pageheader"
import Seo from "@/shared/layouts-components/seo/seo"
import { setServiceRequests, updateServiceRequestStation } from "@/store/ServiceRequestSlice"
import { setStations } from "@/store/StationSlice"
import type { RootState } from "@/store/store"
import dragula from "dragula"
import React, { Fragment, useCallback, useEffect, useRef, useState } from "react"
import { Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import SimpleBar from "simplebar-react"

const SCROLL_SPEED = 50
const EDGE_SIZE = 100
const COLUMN_WIDTH = "300px"

function enableSmoothAutoScroll(container: HTMLElement) {
  let pointerX = 0
  let running = false
  let rafId: number | null = null

  function updatePosition(e: MouseEvent | TouchEvent) {
    pointerX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX
  }

  function loop() {
    if (!running) return

    const rect = container.getBoundingClientRect()
    let scrollStep = 0

    if (pointerX > rect.right - EDGE_SIZE) {
      scrollStep = ((pointerX - (rect.right - EDGE_SIZE)) / EDGE_SIZE) * SCROLL_SPEED
    } else if (pointerX < rect.left + EDGE_SIZE) {
      scrollStep = -((rect.left + EDGE_SIZE - pointerX) / EDGE_SIZE) * SCROLL_SPEED
    }

    if (scrollStep !== 0) container.scrollLeft += scrollStep
    rafId = requestAnimationFrame(loop)
  }

  return {
    start() {
      if (running) return
      running = true
      window.addEventListener("mousemove", updatePosition)
      window.addEventListener("touchmove", updatePosition, { passive: false })
      rafId = requestAnimationFrame(loop)
    },
    stop() {
      running = false
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("touchmove", updatePosition)
      if (rafId) cancelAnimationFrame(rafId)
      rafId = null
    },
  }
}

const extractStation = (id: string) => Number(id.replace("station-", "").replace("-tasks-draggable", ""))

const RequestControlScreen: React.FC = () => {
  const containerRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const boardRef = useRef<HTMLDivElement | null>(null)

  const dispatch = useDispatch()
  const stations = useSelector((state: RootState) => state.station.stations)

  const serviceRequests = useSelector((state: RootState) => state.serviceRequest.serviceRequests)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [, forceTick] = useState(Date.now())

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const [stations, requests] = await Promise.all([StationAPI.getAll(), ServiceRequestAPI.get({ isCompleted: false })])

      dispatch(setStations(stations))
      dispatch(setServiceRequests(requests))
    } catch (err: any) {
      setError(err?.Message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }, [dispatch])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    const timer = setInterval(() => forceTick(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const groupedByStation = serviceRequests.reduce<Record<number, ServiceRequest[]>>((acc, item) => {
    if (!acc[item.stationNum]) acc[item.stationNum] = []
    acc[item.stationNum].push(item)
    return acc
  }, {})

  useEffect(() => {
    const containers = Object.values(containerRefs.current).filter(Boolean) as HTMLDivElement[]
    if (!containers.length) return

    const drake = dragula(containers, {
      direction: "vertical",
      mirrorContainer: document.body,
      revertOnSpill: true,
    })

    let autoScroll: ReturnType<typeof enableSmoothAutoScroll> | null = null

    drake.on("drag", () => {
      if (boardRef.current) {
        autoScroll = enableSmoothAutoScroll(boardRef.current)
        autoScroll.start()
      }
    })

    drake.on("drop", (el: HTMLElement, target: HTMLElement | null, source: HTMLElement | null) => {
      if (!target || !source) return

      const tableNum = Number(el.dataset.tableNum)
      const fromStation = extractStation(source.id)
      const toStation = extractStation(target.id)

      if (fromStation === toStation) return

      drake.cancel(true)

      dispatch(updateServiceRequestStation({ tableNum, stationNum: toStation }))

      ServiceRequestAPI.changeStation({ tableNum, stationNum: toStation }).catch(() => dispatch(updateServiceRequestStation({ tableNum, stationNum: fromStation })))
    })

    drake.on("dragend", () => {
      autoScroll?.stop()
      autoScroll = null
    })

    return () => {
      drake.destroy()
      autoScroll?.stop()
    }
  }, [serviceRequests, dispatch])

  return (
    <Fragment>
      <Seo title="Request Control" />
      <Pageheader title="Request Control" currentpage="Request Control" activepage="Request Control" />

      <div className="d-flex justify-content-end mb-3">
        <Button variant="outline-primary" onClick={fetchData}>
          Refresh
        </Button>
      </div>

      {loading && <LoadingState text="Loading request control ..." />}
      {!loading && error && <ErrorState message={error} />}

      {!loading && !error && (
        <div ref={boardRef} className="d-flex flex-nowrap overflow-x-auto pb-3" style={{ gap: "1rem", minHeight: "70vh" }}>
          {stations.map(station => {
            const cards = groupedByStation[station.stationNum] || []

            return (
              <div
                key={station.stationNum}
                style={{
                  width: COLUMN_WIDTH,
                  flex: "0 0 auto",
                  background: "rgba(0,0,0,0.15)",
                  borderRadius: "8px",
                  padding: "8px",
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-2 px-1">
                  <span className="fw-bold fs-5 text-primary">{station.stationName || `Station ${station.stationNum}`}</span>
                  <span className="badge bg-light text-dark fs-6">{cards.length}</span>
                </div>

                <SimpleBar style={{ maxHeight: "calc(100vh - 280px)" }}>
                  <div
                    id={`station-${station.stationNum}-tasks-draggable`}
                    ref={el => {
                      containerRefs.current[station.stationNum] = el
                    }}
                    style={{ minHeight: "200px" }}
                  >
                    {cards.map(card => (
                      <div key={card._id} data-table-num={card.tableNum} className="mb-2">
                        <RequestCard kanban={card} />
                      </div>
                    ))}
                  </div>
                </SimpleBar>
              </div>
            )
          })}
        </div>
      )}
    </Fragment>
  )
}

export default RequestControlScreen
