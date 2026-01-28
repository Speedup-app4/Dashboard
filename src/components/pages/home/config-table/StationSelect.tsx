import { useSelector } from "react-redux"
import { Dropdown } from "react-bootstrap"
import type { RootState } from "@/store/store"
import type { Station } from "@/api/StationAPI"

interface Props {
  value: Station
  onChange: (station: Station) => void
  highlight?: boolean
}

export const StationSelect: React.FC<Props> = ({ value, onChange, highlight }) => {
  const stations = useSelector((state: RootState) => state.station.stations)

  return (
    <Dropdown align="end">
      <Dropdown.Toggle size="sm" variant={highlight ? "warning" : "outline-danger"}>
        {value.stationName || `Station ${value.stationNum}`}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {stations.map(st => (
          <Dropdown.Item key={st._id} active={st._id === value._id} disabled={!st.isActive} onClick={() => onChange(st)}>
            {st.stationName || `Station ${st.stationNum}`}
            {!st.isActive && <span className="ms-2 text-muted">(inactive)</span>}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  )
}
