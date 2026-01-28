import type { Station } from "@/api/StationAPI"
import type { Table } from "@/api/TableAPI"
import { Button, Form, Modal } from "react-bootstrap"
import { useState } from "react"

interface Props {
  show: boolean
  stations: Station[]
  onClose: () => void
  onAdd: (table: Table) => void
}

export const AddTableModal: React.FC<Props> = ({ show, stations, onClose, onAdd }) => {
  const [tableNum, setTableNum] = useState<number | "">("")
  const [stationId, setStationId] = useState("")

  const handleAdd = () => {
    if (!tableNum || !stationId) return

    const station = stations.find(s => s._id === stationId)
    if (!station) return

    const now = new Date().toISOString()

    onAdd({
      _id: crypto.randomUUID(),
      tableNum: Number(tableNum),
      station,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    })

    setTableNum("")
    setStationId("")
    onClose()
  }

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Table</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Table Number</Form.Label>
            <Form.Control value={tableNum} onChange={e => setTableNum(e.target.value ? Number(e.target.value) : "")} />
          </Form.Group>

          <Form.Group>
            <Form.Label>Station</Form.Label>
            <Form.Select value={stationId} onChange={e => setStationId(e.target.value)}>
              <option value="">Select Station</option>
              {stations.map(st => (
                <option key={st._id} value={st._id} disabled={!st.isActive}>
                  {st.stationName || `Station ${st.stationNum}`}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-light" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" disabled={!tableNum || !stationId} onClick={handleAdd}>
          Add Table
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
