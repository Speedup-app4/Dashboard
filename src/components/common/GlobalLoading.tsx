import { Spinner } from "react-bootstrap"
import { useSelector } from "react-redux"
import type { RootState } from "@/store/store"

const GlobalLoading = () => {
  const { globalLoading, loadingText } = useSelector((state: RootState) => state.ui)

  if (!globalLoading) return null

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(2px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "all",
      }}
    >
      <div className="text-center text-light">
        <Spinner animation="border" />
        {loadingText && <div className="mt-3 fs-14">{loadingText}</div>}
      </div>
    </div>
  )
}

export default GlobalLoading
