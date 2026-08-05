import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  label?: string;
  className?: string;
}

export function LoadingSpinner({ label, className }: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 py-12 text-muted-foreground",
        className
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin" />
      {label ? <p className="text-sm">{label}</p> : null}
    </div>
  );
}
