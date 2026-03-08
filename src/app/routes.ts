import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { ServiceDetail } from "./pages/ServiceDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "services/:serviceId",
        Component: ServiceDetail,
      },
    ],
  },
]);
