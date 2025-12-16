import Header from "../../components/Header";
import Link from "next/link";

/*
  Layout specific to the `/student` section. This layout nests under the
  root layout and provides a sidebar and page content area for the
  student dashboard pages. Detailed comments explain structure.
*/
export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* Reusable header shared across the app */}
      <Header />

      {/* Main shell: sidebar on the left, content on the right. The CSS
          classes are defined in `app/globals.css`. */}
      <div className="container student-shell">
        <aside className="student-sidebar card">
          <h3 className="section-title">Student Menu</h3>
          <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {/* These links navigate to nested routes under /student */}
            <Link className="nav-link" href="/student">
              Overview
            </Link>
            <Link className="nav-link" href="/student/profile">
              Profile
            </Link>
            <Link className="nav-link" href="/student/courses">
              Courses
            </Link>
            <Link className="nav-link" href="/student/settings">
              Settings
            </Link>
          </nav>
        </aside>

        <section className="student-content">
          {/* Render the nested student page here */}
          {children}
        </section>
      </div>
    </div>
  );
}
