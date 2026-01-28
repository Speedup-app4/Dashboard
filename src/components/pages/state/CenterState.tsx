import React from "react"

interface CenterStateProps {
  minHeight?: string | number
  children: React.ReactNode
}

export const CenterState: React.FC<CenterStateProps> = ({ minHeight = "70vh", children }) => {
  return (
    <div style={{ minHeight }} className="d-flex align-items-center justify-content-center text-center">
      {children}
    </div>
  )
}
