import { ServiceRequestAPI } from "@/api/ServieRequestAPI"
import RequestCard from "@/components/common/RequestCard"
import { EmptyState } from "@/components/pages/state/EmtyState"
import { ErrorState } from "@/components/pages/state/ErrorState"
import { LoadingState } from "@/components/pages/state/LoadingState"
import Pageheader from "@/shared/layouts-components/pageheader/pageheader"
import Seo from "@/shared/layouts-components/seo/seo"
import { setServiceRequests } from "@/store/ServiceRequestSlice"
import type { RootState } from "@/store/store"
import React, { Fragment, useCallback, useEffect, useState } from "react"
import { Col, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"

const DashboardScreen: React.FC = () => {
  const dispatch = useDispatch()
  const serviceRequests = useSelector((state: RootState) => state.serviceRequest.serviceRequests)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [, forceTick] = useState(Date.now())

  const fetchData = useCallback(() => {
    setLoading(true)
    setError(null)

    ServiceRequestAPI.get({ isCompleted: false })
      .then(res => dispatch(setServiceRequests(res)))
      .catch(err => setError(err?.Message || "Something went wrong. Please try again."))
      .finally(() => setLoading(false))
  }, [dispatch])

  useEffect(() => fetchData(), [fetchData])

  useEffect(() => {
    const timer = setInterval(() => forceTick(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <Fragment>
      <Seo title="Dashboard" />
      <Pageheader title="Dashboard" currentpage="Dashboard" activepage="Dashboard" />

      {loading && <LoadingState text="Loading dashboard..." />}

      {!loading && error && <ErrorState message={error} />}

      {!loading && !error && serviceRequests.length === 0 && (
        <EmptyState title="No service requests yet" description="Once a request is created, it will appear here." />
      )}

      {!loading && !error && serviceRequests.length > 0 && (
        <Row>
          {serviceRequests
            .slice()
            .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
            .map(item => (
              <Col xxl={3} key={item._id}>
                <RequestCard kanban={item} />
              </Col>
            ))}
        </Row>
      )}
    </Fragment>
  )
}

export default DashboardScreen
