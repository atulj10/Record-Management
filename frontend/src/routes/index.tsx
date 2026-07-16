import { ROUTES } from "@/constants";
import { AppLayout } from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/Dashboard";
import CustomersPage from "@/pages/Customers";
import ContractsPage from "@/pages/Contracts";
import NotFoundPage from "@/pages/NotFound";

export const routes = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: ROUTES.CUSTOMERS.replace(/^\//, ""),
        element: <CustomersPage />,
      },
      {
        path: ROUTES.CONTRACTS.replace(/^\//, ""),
        element: <ContractsPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];