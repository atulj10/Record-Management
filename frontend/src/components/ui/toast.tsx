import * as React from "react";
import { Toast } from "radix-ui";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";

import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error" | "info";

interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastData extends ToastOptions {
  id: number;
  variant: ToastVariant;
}

type Listener = (toast: Omit<ToastData, "id">) => void;

const listeners = new Set<Listener>();
let counter = 0;

// eslint-disable-next-line react-refresh/only-export-components -- imperative API used outside components
export function toast(options: ToastOptions) {
  const payload = { ...options, variant: options.variant ?? "success" };
  listeners.forEach((listener) => listener(payload));
}

const ICONS: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

const ICON_COLORS: Record<ToastVariant, string> = {
  success: "text-foreground",
  error: "text-foreground",
  info: "text-muted-foreground",
};

export function Toaster() {
  const [toasts, setToasts] = React.useState<ToastData[]>([]);

  React.useEffect(() => {
    const listener: Listener = (t) => {
      const id = ++counter;
      setToasts((prev) => [...prev, { ...t, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4000);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <Toast.Provider swipeDirection="right" duration={4000}>
      {toasts.map((t) => {
        const Icon = ICONS[t.variant];
        return (
          <Toast.Root
            key={t.id}
            className={cn(
              "pointer-events-auto relative flex w-full items-start gap-3 rounded-md border bg-background p-4 shadow-lg data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=open]:slide-in-from-right-full"
            )}
          >
            <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", ICON_COLORS[t.variant])} />
            <div className="grid gap-1">
              <Toast.Title className="text-sm font-semibold">
                {t.title}
              </Toast.Title>
              {t.description ? (
                <Toast.Description className="text-sm text-muted-foreground">
                  {t.description}
                </Toast.Description>
              ) : null}
            </div>
            <Toast.Close
              className={cn(
                "absolute right-2 top-2 rounded-md p-1 text-muted-foreground opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
              )}
            >
              <X className="h-4 w-4" />
            </Toast.Close>
          </Toast.Root>
        );
      })}
      <Toast.Viewport
        className={cn(
          "fixed top-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-sm sm:flex-col"
        )}
      />
    </Toast.Provider>
  );
}
