import { ServiceRequestAPI, type ServiceRequest } from "@/api/ServieRequestAPI"
import RequestCard from "@/components/common/RequestCard"
import { EmptyState } from "@/components/pages/state/EmtyState"
import { ErrorState } from "@/components/pages/state/ErrorState"
import { LoadingState } from "@/components/pages/state/LoadingState"
import Pageheader from "@/shared/layouts-components/pageheader/pageheader"
import Seo from "@/shared/layouts-components/seo/seo"
import React, { Fragment, useCallback, useEffect, useState } from "react"
import { Col, Row } from "react-bootstrap"

const HistoryScreen: React.FC = () => {
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchServiceRequests = useCallback(() => {
    setLoading(true)
    setError(null)

    ServiceRequestAPI.get({ isCompleted: true })
      .then(res => setServiceRequests(res))
      .catch(err => setError(err?.Message || "Something went wrong. Please try again."))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => fetchServiceRequests(), [fetchServiceRequests])

  return (
    <Fragment>
      <Seo title="History" />
      <Pageheader title="History" currentpage="History" activepage="History" />

      {loading && <LoadingState text="Loading history ..." />}

      {!loading && error && <ErrorState message={error} />}

      {!loading && !error && serviceRequests.length === 0 && (
        <EmptyState title="No service requests yet" description="Once a request is finished, it will appear here." />
      )}

      {!loading && !error && serviceRequests.length > 0 && (
        <Row>
          {serviceRequests
            .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
            .map((item, index) => (
              <Col xxl={3} key={index}>
                <RequestCard kanban={item} />
              </Col>
            ))}
        </Row>
      )}
    </Fragment>
  )
}

export default HistoryScreen
