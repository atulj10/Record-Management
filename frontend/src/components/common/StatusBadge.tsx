import { Badge, type BadgeProps } from "@/components/ui/badge";

type BadgeVariant = NonNullable<BadgeProps["variant"]>;

const STATUS_VARIANTS: Record<string, BadgeVariant> = {
  ACTIVE: "success",
  EXPIRED: "secondary",
  CANCELLED: "destructive",
  REMOVED: "warning",
  OWNER: "violet",
  ADMIN: "info",
  EMPLOYEE: "secondary",
};

interface StatusBadgeProps {
  value: string;
}

export function StatusBadge({ value }: StatusBadgeProps) {
  const variant = STATUS_VARIANTS[value] ?? "outline";
  return <Badge variant={variant}>{value}</Badge>;
}
