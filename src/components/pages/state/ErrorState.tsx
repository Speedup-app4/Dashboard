import { CenterState } from "./CenterState"

interface ErrorStateProps {
  message: string
  minHeight?: string | number
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message = "An error occurred", minHeight = "70vh" }) => {
  return (
    <CenterState minHeight={minHeight}>
      <div className="text-danger fw-semibold">{message}</div>
    </CenterState>
  )
}
