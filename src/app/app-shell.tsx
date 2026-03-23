import type { PropsWithChildren } from "react";
import { Breadcrumbs } from "../features/layout/components/breadcrumbs";
import { Sidebar } from "../features/layout/components/sidebar";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Breadcrumbs />
        {children}
      </main>
    </div>
  );
}
