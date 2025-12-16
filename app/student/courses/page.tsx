/*
  Courses list at /student/courses
  Demonstrates a different UI: a simple list of enrolled courses.
*/
const mockCourses = [
  { id: 1, title: "Intro to Computer Science", progress: "72%" },
  { id: 2, title: "Data Structures", progress: "45%" },
  { id: 3, title: "Web Development", progress: "88%" },
];

export default function StudentCourses() {
  return (
    <div>
      <h2 className="section-title">Courses</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {mockCourses.map((c) => (
          <div key={c.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{c.title}</strong>
              <span className="muted">{c.progress}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
