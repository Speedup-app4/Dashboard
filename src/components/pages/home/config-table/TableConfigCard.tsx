import { Card, Form } from "react-bootstrap"
import { StationSelect } from "./StationSelect"
import type { Table } from "@/api/TableAPI"

interface Props {
  table: Table
  original: Table
  onChange: (patch: Partial<Table>) => void
}

export const TableConfigCard: React.FC<Props> = ({ table, original, onChange }) => {
  const stationChanged = table.station._id !== original.station._id

  return (
    <Card className="custom-card h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">🍴 {table.tableNum}</h5>

          <div className="d-flex align-items-center gap-2">
            <span className="fs-13">Active</span>
            <Form.Check type="switch" checked={table.isActive} onChange={e => onChange({ isActive: e.target.checked })} />
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted fs-13">Current station</span>

          <StationSelect value={table.station} highlight={stationChanged} onChange={station => onChange({ station })} />
        </div>
      </Card.Body>
    </Card>
  )
}
