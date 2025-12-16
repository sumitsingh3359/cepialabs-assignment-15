/*
  Settings page at /student/settings
  Expanded with student-specific settings sections. UI-only for demo.
*/
export default function StudentSettings() {
  return (
    <div>
      <h2 className="section-title">Settings</h2>

      {/* Profile Preferences */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 className="section-title">Profile Preferences</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <label>
            Display Name
            <input
              type="text"
              placeholder="Enter display name"
              style={{
                marginTop: 6,
                width: "100%",
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.02)",
                color: "inherit",
              }}
            />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" defaultChecked />
            Show profile publicly
          </label>
        </div>
      </div>

      {/* Notifications */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 className="section-title">Notifications</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" defaultChecked />
            Email updates for new assignments
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" />
            Course announcements
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" defaultChecked />
            Direct messages
          </label>
        </div>
      </div>

      {/* Language & Region */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 className="section-title">Language & Region</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <label>
            Language
            <select
              defaultValue="en"
              style={{
                marginTop: 6,
                width: "100%",
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.02)",
                color: "inherit",
              }}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </label>
        </div>
      </div>

      {/* Save actions */}
      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn">Save Settings</button>
        <button className="nav-link" style={{ border: "1px solid rgba(255,255,255,0.12)" }}>Cancel</button>
      </div>
    </div>
  );
}
