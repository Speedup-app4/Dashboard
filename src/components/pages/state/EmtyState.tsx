import { CenterState } from "./CenterState"

interface EmptyStateProps {
  title?: string
  description?: string
  minHeight?: string | number
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title = "No data available", description, minHeight = "70vh" }) => {
  return (
    <CenterState minHeight={minHeight}>
      <div className="text-muted">
        <h5 className="mb-2">{title}</h5>
        {description && <div>{description}</div>}
      </div>
    </CenterState>
  )
}
