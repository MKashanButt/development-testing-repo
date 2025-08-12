import { createBrowserRouter } from "react-router";
import Dashboard from "./pages/dashboard";
import AppLayout from "./AppLayout";
import Sheets from "./pages/sheets";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/sheets",
        element: <Sheets />,
      },
    ],
  },
]);
