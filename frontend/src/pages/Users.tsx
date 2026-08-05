import * as React from "react";
import { Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

import {
  PageHeader,
  Toolbar,
  ToolbarGroup,
  SearchBar,
  Pagination,
  DataTable,
  type DataTableColumn,
  ErrorState,
  StatusBadge,
} from "@/components/common";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { UserDialog } from "@/components/dialogs/UserDialog";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import { useUsers, useDeleteUser } from "@/hooks/useUsers";
import { useListControls } from "@/hooks/useListControls";
import { useAuth } from "@/context/AuthContext";
import { ROLES, ROLE_LIST } from "@/constants";
import type { Role, User } from "@/types";

export function UsersPage() {
  const { user: currentUser } = useAuth();
  const canManage =
    currentUser?.role === ROLES.OWNER || currentUser?.role === ROLES.ADMIN;

  const controls = useListControls({ defaultSortBy: "created_at" });
  const [roleFilter, setRoleFilter] = React.useState<Role | "">("");

  const usersQuery = useUsers({
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    role: roleFilter || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const deleteUser = useDeleteUser();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | undefined>();
  const [deleteTarget, setDeleteTarget] = React.useState<User | null>(null);

  const columns: DataTableColumn<User>[] = [
    { key: "name", header: "Name", sortable: true, render: (row) => row.name },
    { key: "email", header: "Email", render: (row) => row.email },
    {
      key: "role",
      header: "Role",
      sortable: true,
      render: (row) => <StatusBadge value={row.role} />,
    },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "Actions",
            render: (row: User) => (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setEditingUser(row);
                    setDialogOpen(true);
                  }}
                  aria-label={`Edit ${row.name}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteTarget(row)}
                  aria-label={`Delete ${row.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Team members with access to this organization."
        actions={
          canManage ? (
            <Button
              onClick={() => {
                setEditingUser(undefined);
                setDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          ) : undefined
        }
      />

      <Toolbar>
        <ToolbarGroup>
          <SearchBar
            value={controls.search}
            onChange={controls.setSearch}
            placeholder="Search users..."
            className="w-full sm:w-72"
          />
          <Select
            value={roleFilter}
            onValueChange={(value) => setRoleFilter(value as Role | "")}
          >
            <SelectTrigger className="w-40" aria-label="Filter by role">
              <SelectValue placeholder="All roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All roles</SelectItem>
              {ROLE_LIST.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ToolbarGroup>
        <ToolbarGroup>
          <Button
            variant="outline"
            size="icon"
            onClick={() => usersQuery.refetch()}
            aria-label="Refresh"
            disabled={usersQuery.isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${usersQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
        </ToolbarGroup>
      </Toolbar>

      {usersQuery.isError ? (
        <ErrorState
          title="Unable to load users."
          error={usersQuery.error}
          onRetry={() => usersQuery.refetch()}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={usersQuery.data?.data ?? []}
            getRowId={(row) => row.id}
            loading={usersQuery.isLoading}
            emptyTitle="No users found."
            emptyDescription="Invite your first team member to get started."
            sortBy={controls.sortBy}
            sortOrder={controls.sortOrder}
            onSortChange={controls.handleSortChange}
          />
          <Pagination
            page={controls.page}
            pageSize={controls.pageSize}
            total={usersQuery.data?.pagination?.total ?? 0}
            totalPages={usersQuery.data?.pagination?.totalPages ?? 1}
            onPageChange={controls.setPage}
            onPageSizeChange={controls.setPageSize}
          />
        </>
      )}

      <UserDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        user={editingUser}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title={`Delete user "${deleteTarget?.name}"?`}
        description="The user will be soft-deleted and lose access to the application."
        loading={deleteUser.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteUser.mutateAsync(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
