import { Building2 } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export function Navbar() {
  const { user, organization } = useAuth();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b bg-background px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <Building2 className="h-5 w-5 shrink-0 text-muted-foreground" />
        {organization ? (
          <span className="truncate text-sm font-semibold">
            {organization.name}
          </span>
        ) : (
          <Skeleton className="h-4 w-40" />
        )}
      </div>

      <div className="flex min-w-0 items-center gap-3">
        {user ? (
          <>
            <div className="hidden min-w-0 flex-col items-end sm:flex">
              <span className="max-w-56 truncate text-sm font-medium">
                {user.email}
              </span>
            </div>
            <Badge variant="outline">{user.role}</Badge>
          </>
        ) : (
          <Skeleton className="h-5 w-24" />
        )}
      </div>
    </header>
  );
}
