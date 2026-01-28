import * as Svgicons from "./menusvg-icons"

export const MENUITEMS: any = [
  {
    menutitle: "MAIN",
  },
  {
    title: "Dashboards",
    icon: Svgicons.Dashboardicon,
    type: "sub",
    active: false,
    dirchange: false,
    children: [
      {
        path: `${import.meta.env.BASE_URL}dashboards/service-staff`,
        icon: Svgicons.Nested1icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Service Staff",
      },
      {
        path: `${import.meta.env.BASE_URL}dashboards/service-dashboard`,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Service Dashboard",
      },
      {
        path: `${import.meta.env.BASE_URL}dashboards/service-history`,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Service History",
      },
      {
        path: `${import.meta.env.BASE_URL}dashboards/service-config`,
        icon: Svgicons.Nested2icon,
        type: "link",
        active: false,
        selected: false,
        dirchange: false,
        title: "Service Config",
      },
    ],
  },
]
