import type { ServiceRequest, ServiceStatus } from "@/api/ServieRequestAPI"
import React, { Fragment } from "react"
import { Card } from "react-bootstrap"

const ServiceStatusLabel: Record<ServiceStatus, string> = {
  CLEAN: "Cleaning",
  ORDER: "Ordering",
  PAYMENT: "Payment",
}

const ServiceStatusColor: Record<ServiceStatus, string> = {
  CLEAN: "bg-orange",
  ORDER: "bg-info",
  PAYMENT: "bg-warning",
}

interface DashboardCardProps {
  kanban: ServiceRequest
  cardClass?: string
}

const RequestCard: React.FC<DashboardCardProps> = ({ kanban, cardClass }) => {
  const createdAtMs = new Date(kanban.createdAt).getTime()

  const minutesAgo = Math.max(0, Math.floor((Date.now() - createdAtMs) / 60000))

  const cardBg = kanban.isCompleted ? "bg-success" : minutesAgo > 15 ? "bg-danger" : minutesAgo > 5 ? "bg-warning" : "bg-info"

  return (
    <Fragment>
      <Card className={`custom-card ${cardBg} bg-opacity-75 ${cardClass || ""}`}>
        <Card.Body className="p-0">
          <div className="p-2 kanban-board-head">
            <div className="d-flex justify-content-between mb-1">
              <div className="fs-12">
                <i className="ri-time-line me-1 align-middle">
                  <span className="fs-14">{new Date(kanban.createdAt).toLocaleString("vi-VN")}</span>
                </i>
              </div>
              <div className="fs-14 fw-bold">{minutesAgo} minutes ago</div>
            </div>

            <div className="kanban-content mt-2">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <h6 className="fw-medium fs-32 mb-0">{`🍴 ${kanban.tableNum}`}</h6>

                {kanban.requestCount >= 2 && (
                  <span
                    className="badge fs-14"
                    style={{
                      background: "#5c2d91",
                      color: "#ffffff",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 6,
                    }}
                  >
                    x{kanban.requestCount}
                  </span>
                )}
              </div>

              <div className="d-flex align-items-center gap-2">
                <div className="d-flex gap-2 flex-wrap">
                  {kanban.serviceStatus.map(status => (
                    <span key={status} className={`badge ${ServiceStatusColor[status]} fs-14`}>
                      {ServiceStatusLabel[status]}
                    </span>
                  ))}
                </div>

                <span className="fs-15 ms-auto">{`Station ${kanban.stationNum}`}</span>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Fragment>
  )
}

export default RequestCard
