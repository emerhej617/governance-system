import { useEffect, useState } from "react";
import "./App.css";

type GovernanceSystem = {
  systemId: number;
  systemCode: string;
  systemName: string;
};

function App() {
  const [systems, setSystems] = useState<GovernanceSystem[]>([]);
  const [systemCode, setSystemCode] = useState("");
  const [systemName, setSystemName] = useState("");
  const [loading, setLoading] = useState(true);

  const loadSystems = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/systems");
      const data = await response.json();
      setSystems(data);
    } catch (error) {
      console.error("Failed to load systems:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSystems();
  }, []);

  const handleAddSystem = async () => {
    if (!systemCode.trim() || !systemName.trim()) {
      alert("Please enter both system code and system name.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/systems", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemCode,
          systemName,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create system");
      }

      setSystemCode("");
      setSystemName("");

      await loadSystems();
    } catch (error) {
      console.error("Failed to create system:", error);
      alert("Could not create system.");
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1>Governance System</h1>
          <p>IT/MIS Governance Administration</p>
        </div>
      </header>

      <main className="content">
        <section className="section-header">
          <div>
            <h2>Systems</h2>
            <p>Manage the systems available in the governance platform.</p>
          </div>
        </section>

        <section className="add-system-card">
          <h3>Add System</h3>

          <div className="form-row">
            <div className="field">
              <label>System Code</label>
              <input
                type="text"
                placeholder="Example: ERP01"
                value={systemCode}
                onChange={(e) => setSystemCode(e.target.value)}
              />
            </div>

            <div className="field">
              <label>System Name</label>
              <input
                type="text"
                placeholder="Example: Company ERP"
                value={systemName}
                onChange={(e) => setSystemName(e.target.value)}
              />
            </div>

            <button onClick={handleAddSystem}>+ Add System</button>
          </div>
        </section>

        <section className="table-card">
          <div className="table-header">
            <h3>Configured Systems</h3>
            <span>{systems.length} system(s)</span>
          </div>

          {loading ? (
            <p className="message">Loading systems...</p>
          ) : systems.length === 0 ? (
            <p className="message">No systems configured yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>System Code</th>
                  <th>System Name</th>
                </tr>
              </thead>

              <tbody>
                {systems.map((system) => (
                  <tr key={system.systemId}>
                    <td>{system.systemId}</td>
                    <td>{system.systemCode}</td>
                    <td>{system.systemName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;