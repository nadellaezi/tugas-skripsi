"use client";

import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className = "" }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center">
      <div
        className={`relative w-full max-w-[430px] min-h-screen bg-white shadow-2xl flex flex-col overflow-hidden ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
