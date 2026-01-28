import type { Station } from "@/api/StationAPI"
import { Card, Form } from "react-bootstrap"

interface Props {
  station: Station
  original: Station
  onChange: (patch: Partial<Station>) => void
}

export const StationConfigCard: React.FC<Props> = ({ station, original, onChange }) => {
  const isDirty = station.stationName !== original.stationName || station.isActive !== original.isActive

  return (
    <Card className={`custom-card h-100 ${!station.isActive ? "opacity-75" : ""}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Station {station.stationNum}</h5>

          <Form.Check type="switch" checked={station.isActive} onChange={e => onChange({ isActive: e.target.checked })} />
        </div>

        <Form.Group>
          <Form.Label className="fs-13">Station name</Form.Label>
          <Form.Control
            size="sm"
            value={station.stationName}
            onChange={e => onChange({ stationName: e.target.value })}
            className={isDirty ? "border-warning" : ""}
          />
        </Form.Group>
      </Card.Body>
    </Card>
  )
}
