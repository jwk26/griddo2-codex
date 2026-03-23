import { Link, useLocation } from "react-router-dom";

export function Breadcrumbs() {
  const { pathname } = useLocation();

  if (pathname === "/calendar/weekly") {
    return (
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>Weekly</span>
      </nav>
    );
  }

  if (pathname.startsWith("/grid/")) {
    const nodeId = pathname.split("/").filter(Boolean).at(-1);

    return (
      <nav aria-label="Breadcrumbs" className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>{nodeId}</span>
      </nav>
    );
  }

  return (
    <nav aria-label="Breadcrumbs" className="breadcrumbs">
      <span>Home</span>
    </nav>
  );
}
