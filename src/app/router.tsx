import { Route, Routes } from "react-router-dom";
import { AppShell } from "./app-shell";

function RootGridStub() {
  return <section data-testid="route-root-grid">Root Grid</section>;
}

export function AppRouter() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<RootGridStub />} />
      </Routes>
    </AppShell>
  );
}
