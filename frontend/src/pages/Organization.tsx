import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Building2,
  CalendarClock,
  FileText,
  Pencil,
  Users,
  Wrench,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionCard } from "@/components/widgets/SectionCard";
import { InfoTable } from "@/components/widgets/InfoTable";
import { StatCard } from "@/components/widgets/StatCard";
import { Button } from "@/components/ui/button";
import { OrganizationDialog } from "@/components/dialogs";
import { StatusBadge } from "@/components/common/StatusBadge";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable/DataTable";
import { useOrganization } from "@/hooks/useOrganization";
import { useCustomers } from "@/hooks/useCustomers";
import { useServices } from "@/hooks/useServices";
import { useContracts } from "@/hooks/useContracts";
import { useContractItems } from "@/hooks/useContractItems";
import { ROUTES, ROLES } from "@/constants";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Contract, ContractItem } from "@/types";

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

export function OrganizationPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const canEdit = user?.role === ROLES.OWNER;
  const [editOpen, setEditOpen] = React.useState(false);

  const organizationQuery = useOrganization();
  const customersQuery = useCustomers({ page: 1, limit: 1 });
  const servicesQuery = useServices({ page: 1, limit: 1 });
  const contractsQuery = useContracts({ page: 1, limit: 1 });
  const renewalsQuery = useContractItems({
    page: 1,
    limit: 1,
    renewalAfter: getToday(),
    status: "ACTIVE",
  });

  const recentContractsQuery = useContracts({
    page: 1,
    limit: 5,
    sortBy: "created_at",
    sortOrder: "desc",
  });
  const upcomingRenewalsQuery = useContractItems({
    page: 1,
    limit: 5,
    sortBy: "renewal_date",
    sortOrder: "asc",
    renewalAfter: getToday(),
    status: "ACTIVE",
  });

  const organization = organizationQuery.data;

  const stats = [
    {
      title: "Customers",
      value: customersQuery.data?.pagination?.total ?? 0,
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Services",
      value: servicesQuery.data?.pagination?.total ?? 0,
      icon: <Wrench className="h-5 w-5" />,
    },
    {
      title: "Contracts",
      value: contractsQuery.data?.pagination?.total ?? 0,
      icon: <FileText className="h-5 w-5" />,
    },
    {
      title: "Upcoming Renewals",
      value: renewalsQuery.data?.pagination?.total ?? 0,
      icon: <CalendarClock className="h-5 w-5" />,
    },
  ];

  const contractColumns: DataTableColumn<Contract>[] = [
    {
      key: "contract_number",
      header: "Contract Number",
      render: (row) => (
        <Link
          to={ROUTES.CONTRACT_DETAILS(row.id)}
          className="font-medium text-primary hover:underline"
        >
          {row.contract_number}
        </Link>
      ),
    },
    { key: "customer", header: "Customer", render: (row) => row.customer?.name ?? "-" },
    { key: "status", header: "Status", render: (row) => <StatusBadge value={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(row?.total) },
    { key: "start_date", header: "Start Date", render: (row) => formatDate(row.start_date) },
    { key: "end_date", header: "End Date", render: (row) => formatDate(row.end_date) },
  ];

  const renewalColumns: DataTableColumn<ContractItem>[] = [
    { key: "contract", header: "Contract", render: (row) => row.contract?.contract_number ?? "-" },
    { key: "item", header: "Item", render: (row) => row.item_name },
    { key: "renewal_date", header: "Renewal Date", render: (row) => formatDate(row.renewal_date) },
    { key: "status", header: "Status", render: (row) => <StatusBadge value={row.status} /> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Organization overview and recent activity."
        actions={
          canEdit ? (
            <Button onClick={() => setEditOpen(true)}>
              <Pencil className="h-4 w-4" />
              Edit Organization
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
          />
        ))}
      </div>

      <SectionCard
        title="Organization Information"
        description="Profile details of your organization."
      >
        {organizationQuery.isLoading ? (
          <div className="flex justify-center py-8">
            <Building2 className="h-6 w-6 animate-pulse text-muted-foreground" />
          </div>
        ) : organization ? (
          <InfoTable
            rows={[
              { label: "Name", value: organization.name },
              { label: "Abbreviation", value: organization.abbreviation },
              { label: "Email", value: organization.email },
              { label: "Phone", value: organization.phone },
              { label: "Address", value: organization.address },
            ]}
          />
        ) : null}
      </SectionCard>

      <SectionCard
        title="Latest Contracts"
        description="Most recently created contracts."
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link to={ROUTES.CONTRACTS}>View all</Link>
          </Button>
        }
      >
        <DataTable
          columns={contractColumns}
          data={recentContractsQuery.data?.data ?? []}
          getRowId={(row) => row.id}
          loading={recentContractsQuery.isLoading}
          emptyTitle="No contracts yet."
          emptyDescription="Create your first contract to get started."
          onRowClick={(row) => navigate(ROUTES.CONTRACT_DETAILS(row.id))}
        />
      </SectionCard>

      <SectionCard
        title="Upcoming Renewals"
        description="Contract items due for renewal."
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link to={ROUTES.UPCOMING_RENEWALS}>View all</Link>
          </Button>
        }
      >
        <DataTable
          columns={renewalColumns}
          data={upcomingRenewalsQuery.data?.data ?? []}
          getRowId={(row) => row.id}
          loading={upcomingRenewalsQuery.isLoading}
          emptyTitle="No upcoming renewals."
          emptyDescription="Renewals due in the future will appear here."
          onRowClick={(row) =>
            navigate(ROUTES.CONTRACT_DETAILS(row.contract_id))
          }
        />
      </SectionCard>

      <OrganizationDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        organization={organization}
      />
    </div>
  );
}
