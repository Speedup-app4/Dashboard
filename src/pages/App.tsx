import BackToTop from "@/components/common/BackToTop"
import GlobalLoading from "@/components/common/GlobalLoading"
import ScrollProgress from "@/components/common/ScrollProgress"
import Switcher from "@/components/common/Switcher"
import SideBar from "@/components/layout/sidebar/SideBar"
import { Initialload } from "@/contextapi"
import Footer from "@/shared/layouts-components/footer/footer"
import Header from "@/shared/layouts-components/header/header"
import { data$, getState } from "@/shared/layouts-components/services/switcherServices"
import { initSocket } from "@/socket/initSocket"
import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import { Fragment } from "react/jsx-runtime"

function App() {
  const [pageloading, setpageloading] = useState(false)

  let [variable, setVariable] = useState(getState())

  useEffect(() => {
    const subscription = data$.subscribe(e => setVariable(e))

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    initSocket()
  }, [])

  let containerclass = variable.dataPageStyle === "flat" ? "main-body-container" : ""

  return (
    <Fragment>
      <Initialload.Provider value={{ pageloading, setpageloading }}>
        <ScrollProgress />
        <BackToTop />
        <Switcher />
        <Header />
        <SideBar />
        <GlobalLoading />
        <div className="main-content app-content">
          <div className={`container-fluid page-container ${containerclass}`}>
            <Outlet />
          </div>
        </div>
        <Footer />
      </Initialload.Provider>
    </Fragment>
  )
}

export default App
