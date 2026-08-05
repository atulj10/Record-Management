import * as React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Building2,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  FileText,
  LogOut,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

const SIDEBAR_COLLAPSED_KEY = "sidebar_collapsed";

const NAV_ITEMS = [
  { to: ROUTES.ORGANIZATION, label: "Organization", icon: Building2 },
  { to: ROUTES.CUSTOMERS, label: "Customers", icon: Users },
  { to: ROUTES.SERVICES, label: "Services", icon: Wrench },
  { to: ROUTES.CONTRACTS, label: "Contracts", icon: FileText },
  { to: ROUTES.UPCOMING_RENEWALS, label: "Upcoming Renewals", icon: CalendarClock },
  { to: ROUTES.USERS, label: "Users", icon: ShieldCheck },
];

export function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState<boolean>(
    () => localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "true"
  );

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(!prev));
      return !prev;
    });
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r bg-background transition-[width] duration-200",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div
        className={cn(
          "flex h-14 items-center border-b",
          collapsed ? "justify-center px-2" : "justify-between px-4"
        )}
      >
        {!collapsed ? (
          <span className="truncate text-base font-bold tracking-tight">
            AERB Manager
          </span>
        ) : null}
        <button
          type="button"
          onClick={toggleCollapsed}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                collapsed && "justify-center px-0",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )
            }
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed ? <span className="truncate">{item.label}</span> : null}
          </NavLink>
        ))}
      </nav>

      <div className="border-t p-2">
        <button
          type="button"
          onClick={handleLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
            collapsed && "justify-center px-0"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed ? <span>Logout</span> : null}
        </button>
      </div>
    </aside>
  );
}
