import {
  LayoutGrid,
  FileText,
  Users,
  Receipt,
  Wallet,
  Package,
  BarChart3,
} from "lucide-react";

export const NAV_ITEMS = [
  { to: "/dashboard", icon: LayoutGrid, label: "Tableau de bord" },
  { to: "/invoices", icon: FileText, label: "Factures" },
  { to: "/clients", icon: Users, label: "Clients" },
  { to: "/expenses", icon: Receipt, label: "Dépenses" },
  { to: "/payments", icon: Wallet, label: "Paiements" },
  { to: "/items", icon: Package, label: "Services" },
  { to: "/reports", icon: BarChart3, label: "Rapports" },
];