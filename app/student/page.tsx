/*
  Student dashboard home (index) at /student
  This page shows a brief overview / welcome section. Each student
  page below provides a distinct UI as required.
*/
export default function StudentHome() {
  return (
    <div>
      <h2 className="section-title">Welcome, Student</h2>
      <div className="card">
        <p className="lead">
          This is the student dashboard home. Use the sidebar to navigate
          to specific sections such as your profile, enrolled courses, or
          settings.
        </p>
      </div>
    </div>
  );
}
