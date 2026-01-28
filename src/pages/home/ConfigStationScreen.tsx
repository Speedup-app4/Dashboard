import { StationAPI, type Station } from "@/api/StationAPI"
import { AddStationModal } from "@/components/pages/home/config-station/AddStationModal"
import { StationConfigCard } from "@/components/pages/home/config-station/StationConfigCard"
import { EmptyState } from "@/components/pages/state/EmtyState"
import { ErrorState } from "@/components/pages/state/ErrorState"
import { LoadingState } from "@/components/pages/state/LoadingState"
import Pageheader from "@/shared/layouts-components/pageheader/pageheader"
import Seo from "@/shared/layouts-components/seo/seo"
import { setStations } from "@/store/StationSlice"
import type { RootState } from "@/store/store"
import { Fragment, useEffect, useMemo, useState } from "react"
import { Button, Col, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"

const StationConfigScreen = () => {
  const dispatch = useDispatch()
  const stations = useSelector((state: RootState) => state.station.stations)

  const [originalStations, setOriginalStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    setLoading(true)
    StationAPI.getAll()
      .then(res => {
        dispatch(setStations(res))
        setOriginalStations(res)
      })
      .catch(err => setError(err?.Message || "Failed to load stations"))
      .finally(() => setLoading(false))
  }, [dispatch])

  const updateStation = (id: string, patch: Partial<Station>) => dispatch(setStations(stations.map(s => (s._id === id ? { ...s, ...patch } : s))))

  const isDirty = useMemo(() => {
    if (stations.length !== originalStations.length) return true

    return stations.some((s, i) => {
      const o = originalStations[i]
      return s.stationName !== o.stationName || s.isActive !== o.isActive
    })
  }, [stations, originalStations])

  const handleSave = () => {
    const changed = stations.filter((s, i) => {
      const o = originalStations[i]
      return !o || s.stationName !== o.stationName || s.isActive !== o.isActive
    })

    StationAPI.updateStation([...changed.map(s => ({ stationNum: s.stationNum, stationName: s.stationName, isActive: s.isActive }))])

    console.log("SEND API:", changed)

    setOriginalStations(stations)
  }

  return (
    <Fragment>
      <Seo title="Station Config" />
      <Pageheader title="Station Config" currentpage="Station Config" activepage="Station Config" />

      {loading && <LoadingState text="Loading stations..." />}
      {!loading && error && <ErrorState message={error} />}

      {!loading && !error && stations.length === 0 && (
        <div className="d-flex flex-column align-items-center gap-3">
          <EmptyState title="No stations" description="Create your first station." />
          <Button onClick={() => setShowAddModal(true)}>Add station</Button>
        </div>
      )}

      {!loading && !error && stations.length > 0 && (
        <>
          <Row className="g-3">
            {stations.map((st, i) => (
              <Col xxl={3} xl={4} lg={6} key={st._id}>
                <StationConfigCard station={st} original={originalStations[i]} onChange={patch => updateStation(st._id, patch)} />
              </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-end gap-2 my-4">
            <Button variant="outline-light" disabled={!isDirty} onClick={() => dispatch(setStations(originalStations))}>
              Cancel
            </Button>

            <Button variant="primary" disabled={!isDirty} onClick={handleSave}>
              Save changes
            </Button>

            <Button variant="outline-primary" onClick={() => setShowAddModal(true)}>
              Add station
            </Button>
          </div>
        </>
      )}

      <AddStationModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={station => {
          dispatch(setStations([...stations, station]))
          setOriginalStations(prev => [...prev, station])
        }}
      />
    </Fragment>
  )
}

export default StationConfigScreen
