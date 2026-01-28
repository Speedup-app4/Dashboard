import Error404 from "@/components/pages/error/404-error/404-error"
import Signin from "@/firebase/login"
import App from "@/pages/App"
import AuthenticationLayout from "@/pages/authenticationlayout"
import Firebaselayout from "@/pages/Firebaselayout"
import ServiceCallPage from "@/pages/ServiceCallPage"
import * as Svgicons from "@/routes/MENU_ICONS"
import type { ValueOf } from "@/types/utils"
import { lazy } from "react"
import { Route, Routes } from "react-router-dom"

const RequestControllScreen = lazy(() => import("@/pages/home/RequestControlScreen"))
const DashboardScreen = lazy(() => import("@/pages/home/DashboardScreen"))
const HistoryScreen = lazy(() => import("@/pages/home/HistoryScreen"))
const ConfigTableScreen = lazy(() => import("@/pages/home/ConfigTableScreen"))
const ConfigStationScreen = lazy(() => import("@/pages/home/ConfigStationScreen"))

const BASE_URL = import.meta.env.BASE_URL

export const ROUTE_PATH = {
  SALES: `${BASE_URL}home/sales`,
  REQUEST_CONTROL: `${BASE_URL}home/request-control`,
  DASHBOARD: `${BASE_URL}home/dashboard`,
  HISTORY: `${BASE_URL}home/history`,
  CONFIG_TABLE: `${BASE_URL}home/config-table`,
  CONFIG_STATION: `${BASE_URL}home/config-station`,

  SIGN_IN: `${BASE_URL}common/firebase/signin`,
  ERROR_404: `${BASE_URL}pages/authentication/error/404-error`,
  SERVICE_CALL: `${BASE_URL}service-call`,
} as const

export type ROUTE_PATH_TYPE = ValueOf<typeof ROUTE_PATH>

const RouteData = [
  { id: 1, path: ROUTE_PATH.REQUEST_CONTROL, element: <RequestControllScreen /> },
  { id: 2, path: ROUTE_PATH.DASHBOARD, element: <DashboardScreen /> },
  { id: 3, path: ROUTE_PATH.HISTORY, element: <HistoryScreen /> },
  { id: 4, path: ROUTE_PATH.CONFIG_TABLE, element: <ConfigTableScreen /> },
  { id: 5, path: ROUTE_PATH.CONFIG_STATION, element: <ConfigStationScreen /> },
]

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path={`${BASE_URL}`} element={<Firebaselayout />}>
        <Route index element={<Signin />} />
        <Route path={ROUTE_PATH.SIGN_IN} element={<Signin />} />
      </Route>

      <Route path={`${BASE_URL}`} element={<App />}>
        {RouteData.map(idx => (
          <Route key={idx.id} path={idx.path} element={idx.element} />
        ))}
      </Route>

      <Route path={ROUTE_PATH.SERVICE_CALL} element={<ServiceCallPage />} />

      <Route path={`${BASE_URL}`} element={<AuthenticationLayout />}>
        <Route path="*" element={<Error404 />} />

        <Route path={ROUTE_PATH.ERROR_404} element={<Error404 />} />
      </Route>
    </Routes>
  )
}

export const SIDEBAR_MENU = [
  {
    menutitle: "MAIN",
  },
  {
    title: "Home",
    icon: Svgicons.Dashboardicon,
    type: "sub",
    active: false,
    dirchange: false,
    children: [
      {
        path: ROUTE_PATH.DASHBOARD,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Dashboard",
      },
      {
        path: ROUTE_PATH.REQUEST_CONTROL,
        icon: Svgicons.Nested1icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Request Control",
      },
      {
        path: ROUTE_PATH.HISTORY,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "History",
      },
      {
        path: ROUTE_PATH.CONFIG_TABLE,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Config Table",
      },
      {
        path: ROUTE_PATH.CONFIG_STATION,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Config Station",
      },
    ],
  },
]
