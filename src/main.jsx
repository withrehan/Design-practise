import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Page1 from "./pages/Page1.jsx";
import Home from "./pages/Home.jsx";
import Page2 from "./pages/Page2.jsx";
import Page3 from "./pages/Page3.jsx";
import Page4 from "./pages/Page4.jsx";
import Page5 from "./pages/Page5.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/Home",
        element: <Home />,
      },
      {
        path: "/Microsoft",
        element: <Page1 />,
      },

      {
        path: "/Cisco",
        element: <Page2 />,
      },
      {
        path: "/CompTIA",
        element: <Page3 />,
      },
      {
        path: "/Amazon",
        element: <Page4 />,
      },
       {
        path: "/gogle",
        element: <Page5 />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
