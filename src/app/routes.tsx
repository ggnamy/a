import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Upload } from "./pages/Upload";
import { Results } from "./pages/Results";
import { VirtualTryOn } from "./pages/VirtualTryOn";
import { History } from "./pages/History";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "upload", Component: Upload },
      { path: "results", Component: Results },
      { path: "try-on", Component: VirtualTryOn },
      { path: "history", Component: History },
      { path: "about", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);
