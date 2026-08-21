import { useState } from "react";
import "./App.css";

type GovernanceModule = {
  id: string;
  shortName: string;
  title: string;
  sections: string[];
};

const governanceModules: GovernanceModule[] = [
  {
    id: "uarf",
    shortName: "UARF",
    title: "User Access Request Form",
    sections: [
      "Live UARF Record",
      "Role-Based Access Matrix (RBAM)",
      "Segregation of Duties (SoD) Conflict Matrix",
      "Computerized Systems Inventory List (CSIL)",
      "System Scope",
      "Controlled Lists",
      "Approval Routing",
      "User Lifecycle",
    ],
  },
  {
    id: "configuration",
    shortName: "Configuration",
    title: "Configuration Baseline Register",
    sections: [
      "Baseline Register",
      "Environments",
      "Configuration Control Process",
      "Access, Audit & Testing",
    ],
  },
  {
    id: "incidents",
    shortName: "Security",
    title: "IT/MIS Security Incidents Log",
    sections: [
      "Incident Register",
      "Incident Response",
      "Risk Classification",
      "Backup Failures & Disaster Recovery",
    ],
  },
  {
    id: "assets",
    shortName: "Assets",
    title: "IT/MIS Asset Management System",
    sections: [
      "Inventory Scope",
      "IT/MIS Equipment Management",
      "User Assignment",
      "Standard Workstation Configuration Baseline",
      "Asset Lifecycle",
    ],
  },
];

function App() {
  const [selectedSystem, setSelectedSystem] = useState<GovernanceModule | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  const goHome = () => {
    setSelectedSystem(null);
    setSelectedSection(null);
  };

  const goBackToSystem = () => {
    setSelectedSection(null);
  };

  if (selectedSystem && selectedSection) {
    return (
      <div className="app">
        <header className="topbar">
          <button className="back-button" onClick={goBackToSystem}>
            ← Back
          </button>
          <div>
            <h2>Governance System</h2>
            <p>IT/MIS Governance Administration</p>
          </div>
        </header>

        <main className="page-container">
          <section className="page-card">
            <h1>{selectedSection}</h1>
            <p>This section will contain its records, forms and workflows.</p>
          </section>
        </main>
      </div>
    );
  }

  if (selectedSystem) {
    return (
      <div className="app">
        <header className="topbar">
          <button className="back-button" onClick={goHome}>
            ← All Systems
          </button>
          <div>
            <h2>Governance System</h2>
            <p>IT/MIS Governance Administration</p>
          </div>
        </header>

        <main className="page-container">
          <section className="page-intro">
            <h1>{selectedSystem.shortName}</h1>
            <p>{selectedSystem.title}</p>
          </section>

          <section className="page-card">
            <h3>Categories</h3>

            <div className="categories-grid">
              {selectedSystem.sections.map((section) => (
                <button
                  key={section}
                  className="category-card"
                  onClick={() => setSelectedSection(section)}
                >
                  <span>{section}</span>
                  <strong>→</strong>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="topbar home-topbar">
        <div>
          <h2>Governance System</h2>
          <p>IT/MIS Governance Administration</p>
        </div>
      </header>

      <main className="page-container">
        <section className="page-intro">
          <h1>Access & IT/MIS Governance Systems</h1>
          <p>Select one system to continue.</p>
        </section>

        <div className="systems-grid">
          {governanceModules.map((system) => (
            <button
              key={system.id}
              className="system-card"
              onClick={() => setSelectedSystem(system)}
            >
              <h3>{system.shortName}</h3>
              <p>{system.title}</p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;