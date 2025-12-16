import Link from "next/link";

/*
  Home landing page for the assignment. The default Next.js starter
  content has been removed in favor of a simple entry that points to
  the `student` dashboard routes.
*/
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <main className="container card">
        <h1 className="section-title">Student Dashboard — Demo</h1>
        <p className="muted lead">
          This small demo implements a student dashboard with nested routes.
          Use the link below to explore the dashboard pages (home, profile,
          courses and settings). Styling is dark-first and implemented in
          `app/globals.css`.
        </p>

        <div style={{ marginTop: 18 }}>
          <Link href="/student" className="nav-link">
            Open Student Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
