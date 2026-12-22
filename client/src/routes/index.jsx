import { Navigate, createBrowserRouter } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import PublicOnlyRoute from "@/routes/PublicOnlyRoute";
import ProtectedRoute from "@/routes/ProtectedRoute";

import LandingPage from "@/pages/LandingPage";
import RegisterPage from "@/pages/RegisterPage";
import LoginPage from "@/pages/LoginPage";
import ClientPage from "@/pages/ClientPage";
import ClientDetailPage from "@/pages/ClientDetailPage";
import InvoicesPage from "@/pages/InvoicesPage";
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
        element: <RootLayout />,
        children: [
          { index: true, element: <Navigate to="/clients" replace /> },
          { path: "dashboard", element: <ComingSoon title="Dashboard" /> },
          { path: "invoices", element: <InvoicesPage /> },
          {
            path: "invoices/new",
            element: <ComingSoon title="Édition Facture" />,
          },
          { path: "clients", element: <ClientPage /> },
          { path: "clients/:id", element: <ClientDetailPage /> },
          { path: "expenses", element: <ComingSoon title="Dépenses" /> },
          { path: "payments", element: <ComingSoon title="Paiement"/> },
          { path: "items", element: <ItemsPage /> },
          { path: "reports", element: <ComingSoon title="Rapports" /> },
          { path: "settings", element: <ComingSoon title="Paramètres" /> },
        ],
      },
    ],
  },

  { path: "*", element: <Navigate to="/clients" replace /> },
]);
