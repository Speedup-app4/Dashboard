import { Spinner } from "react-bootstrap"
import { CenterState } from "./CenterState"

interface LoadingStateProps {
  text?: string
  minHeight?: string | number
}

export const LoadingState: React.FC<LoadingStateProps> = ({ text = "Loading...", minHeight = "70vh" }) => {
  return (
    <CenterState minHeight={minHeight}>
      <div>
        <Spinner animation="border" variant="primary" />
        <div className="mt-3 text-muted">{text}</div>
      </div>
    </CenterState>
  )
}
