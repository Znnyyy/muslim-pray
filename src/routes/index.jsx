import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Time from "../pages/Time";
import Template from "../Template";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/time",
        element: <Time />,
      },
    ],
  },
]);
