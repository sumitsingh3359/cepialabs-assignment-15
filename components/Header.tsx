import Link from "next/link";

// Shared header used across the site. Implemented as a server
// component so it can be imported into layouts without client JS.
// Navigation links are only in the sidebar to avoid duplication.
export default function Header() {
  return (
    <header className="site-header container">
      {/* Site title / logo area */}
      <div className="site-title">
        <Link href="/">Student Dashboard</Link>
      </div>
    </header>
  );
}
