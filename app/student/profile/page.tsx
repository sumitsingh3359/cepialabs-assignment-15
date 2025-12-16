/*
  Student profile page at /student/profile
  Shows a compact profile card and some editable fields (UI only).
*/
export default function StudentProfile() {
  return (
    <div>
      <h2 className="section-title">Profile</h2>
      <div className="card">
        <p className="lead">Name: Jane Doe</p>
        <p className="muted">Email: jane.doe@example.com</p>

        <div style={{ marginTop: 12 }}>
          <button style={{ padding: "8px 12px", borderRadius: 8 }}>
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
