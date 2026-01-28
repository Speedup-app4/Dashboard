import { StationAPI, type Station } from "@/api/StationAPI"
import { clearGlobalLoading, setGlobalLoading } from "@/store/UISlice"
import { useState } from "react"
import { Button, Form, Modal } from "react-bootstrap"

interface Props {
  show: boolean
  onClose: () => void
  onAdd: (station: Station) => void
}

export const AddStationModal: React.FC<Props> = ({ show, onClose, onAdd }) => {
  const [stationName, setStationName] = useState("")
  const [stationNum, setStationNum] = useState<number | "">("")

  const handleAdd = () => {
    if (!stationName || !stationNum) return

    setGlobalLoading()

    StationAPI.createStation({ stationNum: Number(stationNum), stationName })
      .then(res => {
        onAdd(res)
        setStationName("")
        setStationNum("")
        onClose()
      })
      .finally(() => clearGlobalLoading())
  }

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Station</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group className="mb-3">
          <Form.Label>Station Number</Form.Label>
          <Form.Control value={stationNum} onChange={e => setStationNum(e.target.value ? Number(e.target.value) : "")} />
        </Form.Group>

        <Form.Group>
          <Form.Label>Station Name</Form.Label>
          <Form.Control value={stationName} onChange={e => setStationName(e.target.value)} />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-light" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" disabled={!stationName || !stationNum} onClick={handleAdd}>
          Add Station
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
