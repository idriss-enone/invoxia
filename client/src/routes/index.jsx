import { Navigate, Outlet, createBrowserRouter } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import PublicOnlyRoute from "@/routes/PublicOnlyRoute";
import ProtectedRoute from "@/routes/ProtectedRoute";

import LandingPage from "@/pages/LandingPage";
import RegisterPage from "@/pages/RegisterPage";
import LoginPage from "@/pages/LoginPage";
import ClientPage from "@/pages/ClientPage";
import ItemsPage from "@/pages/ItemsPage";
import ComingSoon from "@/pages/ComingSoon";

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
        path: "/",
        element: <RootLayout />,
        children: [
          { path: "dashboard", element: <ComingSoon title="Dahboard" /> },
          { path: "invoices", element: <ComingSoon title="Facture" />},
          { path: "invoices/new", element: <ComingSoon title="Edition Facture" /> },
          { path: "clients", element: <ClientPage /> },
          { path: "clients/:id", element: <ComingSoon title="Client Detail" />},
          { path: "expenses", element: <ComingSoon title="Dépenses" /> },
          { path: "payments", element: <ComingSoon title="Paiements" /> },
          { path: "items", element: <ItemsPage /> },
          { path: "reports", element: <ComingSoon title="Rapports" /> },
          { path: "settings", element: <ComingSoon title="Paramètres" /> },
        ],
      },
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },
]);
