import { Navigate, Outlet, createBrowserRouter } from "react-router-dom";
import PublicOnlyRoute from "@/routes/PublicOnlyRoute";
import ProtectedRoute from "@/routes/ProtectedRoute";

import LandingPage from "@/pages/LandingPage";
import RegisterPage from "@/pages/RegisterPage";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },

  {
    element: <PublicOnlyRoute />,
    children: [
      { path: "/register", element: <RegisterPage /> },
      { path: "/login", element: <LoginPage /> },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Outlet />, // à remplacer par <DashboardLayout /> plus tard
        children: [
          { index: true, element: <DashboardPage /> },
          // { path: "invoices", element: <InvoicesPage /> },
          // { path: "clients", element: <ClientsPage /> },
        ],
      },
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },
]);