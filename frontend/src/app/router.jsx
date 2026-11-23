import { createBrowserRouter, Navigate } from "react-router-dom";

import NotFound from "../pages/NotFound";
import Dashboard from "../pages/Dashboard";
import Tasks from "../pages/Tasks";
import Notes from "../pages/Notes";
import RootLayout from "./RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          { index: "/", element: <Dashboard /> },
          { path: "tasks", element: <Tasks /> },
        ],
      },
      {
        path: "notes",
        element: <Notes />,
      },
      {
        path: "tasks",
        element: <Tasks />,
      },
    ],
  },
  {
    path: "*",
    errorElement: <NotFound />,
  },
]);
