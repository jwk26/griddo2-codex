import { Link } from "react-router-dom";
import { useUiStore } from "../../../stores/ui-store";

export function Sidebar() {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  if (!sidebarOpen) {
    return (
      <button
        aria-label="Open sidebar"
        className="sidebar-handle"
        type="button"
        onClick={toggleSidebar}
      >
        Open
      </button>
    );
  }

  return (
    <nav aria-label="Sidebar" className="app-sidebar">
      <div className="app-sidebar-header">
        <span className="app-logo">GridDO</span>
        <button type="button" onClick={toggleSidebar}>
          Hide sidebar
        </button>
      </div>
      <div className="app-sidebar-links">
        <Link to="/">Grid</Link>
        <Link to="/calendar/weekly">Weekly</Link>
      </div>
    </nav>
  );
}
