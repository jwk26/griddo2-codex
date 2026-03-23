import type { PropsWithChildren } from "react";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <nav aria-label="Sidebar" className="app-sidebar">
        <span className="app-logo">GridDO</span>
      </nav>
      <main className="app-main">{children}</main>
    </div>
  );
}
