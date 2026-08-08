import * as React from "react";

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#e6e6e6] p-4">
      <div className="auth-card">
        <div className="text-center">
          <span className="singup">{title}</span>
          {subtitle ? <p className="auth-subtitle">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </div>
  );
}
