import { StationAPI } from "@/api/StationAPI"
import { TableAPI, type Table } from "@/api/TableAPI"
import { AddTableModal } from "@/components/pages/home/config-table/AddTableModal"
import { TableConfigCard } from "@/components/pages/home/config-table/TableConfigCard"
import { EmptyState } from "@/components/pages/state/EmtyState"
import { ErrorState } from "@/components/pages/state/ErrorState"
import { LoadingState } from "@/components/pages/state/LoadingState"
import Pageheader from "@/shared/layouts-components/pageheader/pageheader"
import Seo from "@/shared/layouts-components/seo/seo"
import { setStations } from "@/store/StationSlice"
import { resetTables, setOriginalTables, setTables, updateTable } from "@/store/TableSlice"
import type { RootState } from "@/store/store"
import { Fragment, useEffect, useMemo, useState } from "react"
import { Button, Col, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"

const ConfigTableScreen = () => {
  const dispatch = useDispatch()

  const stations = useSelector((state: RootState) => state.station.stations)
  const tables = useSelector((state: RootState) => state.table.tables)
  const originalTables = useSelector((state: RootState) => state.table.originalTables)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        const [stationsRes, tablesRes] = await Promise.all([StationAPI.getAll(), TableAPI.getAll()])

        dispatch(setStations(stationsRes))
        dispatch(setTables(tablesRes))
        dispatch(setOriginalTables(tablesRes))
      } catch (err: any) {
        setError(err?.Message || "Something went wrong. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [dispatch])

  const isDirty = useMemo(() => {
    if (tables.length !== originalTables.length) return true

    return tables.some((t, i) => {
      const o = originalTables[i]
      return t.station._id !== o.station._id || t.isActive !== o.isActive
    })
  }, [tables, originalTables])

  const handleSave = () => {
    const changed = tables.filter((t, i) => {
      const o = originalTables[i]
      return !o || t.station._id !== o.station._id || t.isActive !== o.isActive
    })

    TableAPI.updateTables(
      changed.map(t => ({
        tableNum: t.tableNum,
        stationNum: t.station.stationNum,
        isActive: t.isActive,
      }))
    )
    dispatch(setOriginalTables(tables))
  }

  return (
    <Fragment>
      <Seo title="Service Config" />
      <Pageheader title="Service Config" currentpage="Service Config" activepage="Service Config" />

      {loading && <LoadingState text="Loading table configuration..." />}

      {!loading && error && <ErrorState message={error} />}

      {!loading && !error && tables.length === 0 && (
        <div className="d-flex flex-column align-items-center gap-3 mt-4">
          <EmptyState title="No tables configured" description="Add your first table to start configuring stations." />

          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            Add new table
          </Button>
        </div>
      )}

      {!loading && !error && tables.length > 0 && (
        <>
          <Row className="g-3">
            {tables.map((table, index) => (
              <Col xxl={3} xl={4} lg={6} key={table._id}>
                <TableConfigCard table={table} original={originalTables[index]} onChange={patch => dispatch(updateTable({ id: table._id, patch }))} />
              </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-end gap-2 my-4">
            <Button variant="outline-light" disabled={!isDirty} onClick={() => dispatch(resetTables())}>
              Cancel
            </Button>

            <Button variant="primary" disabled={!isDirty} onClick={handleSave}>
              Save changes
            </Button>

            <Button variant="outline-primary" onClick={() => setShowAddModal(true)}>
              Add new table
            </Button>
          </div>
        </>
      )}

      <AddTableModal
        show={showAddModal}
        stations={stations}
        onClose={() => setShowAddModal(false)}
        onAdd={(table: Table) => {
          dispatch(setTables([...tables, table]))
          dispatch(setOriginalTables([...originalTables, table]))
        }}
      />
    </Fragment>
  )
}

export default ConfigTableScreen
