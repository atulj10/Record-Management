import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "@/components/layout";
import { ProtectedRoute } from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";
import { ROUTES } from "@/constants";
import { LoginPage } from "@/pages/Login";
import { RegisterPage } from "@/pages/Register";
import { OrganizationPage } from "@/pages/Organization";
import { CustomersPage } from "@/pages/Customers";
import { CustomerDetailsPage } from "@/pages/CustomerDetails";
import { ServicesPage } from "@/pages/Services";
import { ContractsPage } from "@/pages/Contracts";
import { ContractNewPage } from "@/pages/ContractNew";
import { ContractEditPage } from "@/pages/ContractEdit";
import { ContractDetailsPage } from "@/pages/ContractDetails";
import { UpcomingRenewalsPage } from "@/pages/UpcomingRenewals";
import { UsersPage } from "@/pages/Users";
import { NotFoundPage } from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to={ROUTES.ORGANIZATION} replace />} />
          <Route path={ROUTES.ORGANIZATION} element={<OrganizationPage />} />
          <Route path={ROUTES.CUSTOMERS} element={<CustomersPage />} />
          <Route
            path={ROUTES.CUSTOMER_DETAILS(":id")}
            element={<CustomerDetailsPage />}
          />
          <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
          <Route path={ROUTES.CONTRACTS} element={<ContractsPage />} />
          <Route path={ROUTES.CONTRACT_NEW} element={<ContractNewPage />} />
          <Route
            path={ROUTES.CONTRACT_DETAILS(":id")}
            element={<ContractDetailsPage />}
          />
          <Route
            path={ROUTES.CONTRACT_EDIT(":id")}
            element={<ContractEditPage />}
          />
          <Route
            path={ROUTES.UPCOMING_RENEWALS}
            element={<UpcomingRenewalsPage />}
          />
          <Route path={ROUTES.USERS} element={<UsersPage />} />
        </Route>
      </Route>

      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
}
