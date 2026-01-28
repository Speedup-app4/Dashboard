import { Fragment } from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { BrowserRouter } from "react-router-dom"
import "./index.scss"
import RootWrapper from "./pages/Rootwrapper.tsx"
import { AppRoutes } from "./routes/index.tsx"
import { store } from "./store/store.tsx"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Fragment>
    <Provider store={store}>
      <RootWrapper>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </RootWrapper>
    </Provider>
  </Fragment>
)
