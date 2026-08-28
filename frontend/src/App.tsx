import { useState } from "react";

import LiveUarfRecord from "./pages/LiveUarfRecord";
import RbamPage from "./pages/RbamPage";
import SodPage from "./pages/SodPage";
import CsilPage from "./pages/CsilPage";
import SystemScopePage from "./pages/SystemScopePage";
import ControlledListsPage from "./pages/ControlledListsPage";
import UserDirectoryPage from "./pages/UserDirectoryPage";

import ConfigurationBaselinePage from "./pages/ConfigurationBaselinePage";
import SecurityIncidentsPage from "./pages/SecurityIncidentsPage";

import AssetInventoryScopePage from "./pages/AssetInventoryScopePage";
import AssetHardwareInventoryPage from "./pages/AssetHardwareInventoryPage";
import AssetEquipmentManagementPage from "./pages/AssetEquipmentManagementPage";
import AssetUserAssignmentPage from "./pages/AssetUserAssignmentPage";
import AssetWorkstationConfigurationBaselinePage from "./pages/AssetWorkstationConfigurationBaselinePage";

import "./App.css";


type GovernanceModule = {
  id: string;
  title: string;
  cardTitle: string;
  cardSubtitle: string;
  sections: string[];
};


const governanceModules: GovernanceModule[] = [
  {
    id: "uarf",

    title: "UARF",

    cardTitle: "UARF",

    cardSubtitle:
      "User Access Request Form",

    sections: [
      "Live UARF Record",
      "Role-Based Access Matrix (RBAM)",
      "Segregation of Duties (SoD) Conflict Matrix",
      "Computerized Systems Inventory List (CSIL)",
      "System Scope",
      "Controlled Lists",
      "User Directory",
    ],
  },

  {
    id: "configuration",

    title:
      "Configuration Baseline Register",

    cardTitle:
      "Configuration",

    cardSubtitle:
      "Configuration Baseline Register",

    sections: [],
  },

  {
    id: "incidents",

    title:
      "IT/MIS Security Incidents Log",

    cardTitle:
      "Security",

    cardSubtitle:
      "IT/MIS Security Incidents Log",

    sections: [],
  },

  {
    id: "assets",

    title:
      "IT/MIS Asset Management System",

    cardTitle:
      "Assets",

    cardSubtitle:
      "IT/MIS Asset Management System",

    sections: [
      "Inventory Scope",
      "Hardware Inventory List",
      "IT/MIS Equipment Incident Management",
      "User Assignment",
      "Standard Workstation Configuration Baseline",
    ],
  },
];


function App() {

  const [
    selectedSystem,
    setSelectedSystem,
  ] = useState<
    GovernanceModule | null
  >(null);


  const [
    selectedSection,
    setSelectedSection,
  ] = useState<
    string | null
  >(null);


  /* =====================================================
     NAVIGATION
     ===================================================== */

  function openSystem(
    system: GovernanceModule
  ) {

    setSelectedSystem(
      system
    );

    setSelectedSection(
      null
    );
  }


  function openSection(
    section: string
  ) {

    setSelectedSection(
      section
    );
  }


  function goHome() {

    setSelectedSystem(
      null
    );

    setSelectedSection(
      null
    );
  }


  function goBackToSystem() {

    setSelectedSection(
      null
    );
  }


  /* =====================================================
     LIVE UARF
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "Live UARF Record"
  ) {

    return (
      <LiveUarfRecord
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     RBAM
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "Role-Based Access Matrix (RBAM)"
  ) {

    return (
      <RbamPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     SOD
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "Segregation of Duties (SoD) Conflict Matrix"
  ) {

    return (
      <SodPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     CSIL
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "Computerized Systems Inventory List (CSIL)"
  ) {

    return (
      <CsilPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     SYSTEM SCOPE
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "System Scope"
  ) {

    return (
      <SystemScopePage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     CONTROLLED LISTS
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "Controlled Lists"
  ) {

    return (
      <ControlledListsPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     USER DIRECTORY
     ===================================================== */

  if (
    selectedSystem?.id === "uarf" &&
    selectedSection ===
      "User Directory"
  ) {

    return (
      <UserDirectoryPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     CONFIGURATION BASELINE REGISTER
     ===================================================== */

  if (
    selectedSystem?.id ===
      "configuration"
  ) {

    return (
      <ConfigurationBaselinePage
        onBack={
          goHome
        }
      />
    );
  }


  /* =====================================================
     SECURITY INCIDENTS
     ===================================================== */

  if (
    selectedSystem?.id ===
      "incidents"
  ) {

    return (
      <SecurityIncidentsPage
        onBack={
          goHome
        }
      />
    );
  }


  /* =====================================================
     ASSETS - INVENTORY SCOPE
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets" &&
    selectedSection ===
      "Inventory Scope"
  ) {

    return (
      <AssetInventoryScopePage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     ASSETS - HARDWARE INVENTORY LIST
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets" &&
    selectedSection ===
      "Hardware Inventory List"
  ) {

    return (
      <AssetHardwareInventoryPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     ASSETS - EQUIPMENT INCIDENT MANAGEMENT
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets" &&
    selectedSection ===
      "IT/MIS Equipment Incident Management"
  ) {

    return (
      <AssetEquipmentManagementPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     ASSETS - USER ASSIGNMENT
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets" &&
    selectedSection ===
      "User Assignment"
  ) {

    return (
      <AssetUserAssignmentPage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     ASSETS - WORKSTATION CONFIGURATION BASELINE
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets" &&
    selectedSection ===
      "Standard Workstation Configuration Baseline"
  ) {

    return (
      <AssetWorkstationConfigurationBaselinePage
        onBack={
          goBackToSystem
        }
      />
    );
  }


  /* =====================================================
     GENERIC FUTURE SECTION
     ===================================================== */

  if (
    selectedSystem &&
    selectedSection
  ) {

    return (
      <div className="app">

        <header className="brand-header">

          <div className="brand-header-inner">

            <h2>
              Governance System
            </h2>

            <p>
              IT/MIS Governance Administration
            </p>

          </div>

        </header>


        <main className="module-main">

          <button
            type="button"
            className="module-back-button"
            onClick={
              goBackToSystem
            }
          >
            ← Back
          </button>


          <div className="module-heading">

            <h1>
              {selectedSection}
            </h1>

            <p>
              {selectedSystem.title}
            </p>

          </div>

        </main>

      </div>
    );
  }


  /* =====================================================
     UARF MENU
     ===================================================== */

  if (
    selectedSystem?.id ===
      "uarf"
  ) {

    const otherSections =
      selectedSystem.sections.filter(
        section =>
          section !==
          "Live UARF Record"
      );


    return (
      <div className="app">

        <header className="brand-header">

          <div className="brand-header-inner">

            <h2>
              Governance System
            </h2>

            <p>
              IT/MIS Governance Administration
            </p>

          </div>

        </header>


        <main className="uarf-main">

          <button
            type="button"
            className="module-back-button"
            onClick={
              goHome
            }
          >
            ← Back
          </button>


          <div className="uarf-heading">

            <h1>
              UARF
            </h1>

            <p>
              Select a section to continue.
            </p>

          </div>


          <div className="uarf-record-row">

            <button
              type="button"
              className="uarf-card"
              onClick={() =>
                openSection(
                  "Live UARF Record"
                )
              }
            >
              Live UARF Record
            </button>

          </div>


          <div className="uarf-grid">

            {otherSections.map(
              section => (

                <button
                  key={
                    section
                  }
                  type="button"
                  className="uarf-card"
                  onClick={() =>
                    openSection(
                      section
                    )
                  }
                >
                  {section}
                </button>

              )
            )}

          </div>

        </main>

      </div>
    );
  }


  /* =====================================================
     ASSETS MENU
     ===================================================== */

  if (
    selectedSystem?.id ===
      "assets"
  ) {

    return (
      <div className="app">

        <header className="brand-header">

          <div className="brand-header-inner">

            <h2>
              Governance System
            </h2>

            <p>
              IT/MIS Governance Administration
            </p>

          </div>

        </header>


        <main className="module-main">

          <button
            type="button"
            className="module-back-button"
            onClick={
              goHome
            }
          >
            ← Back
          </button>


          <div className="module-heading">

            <h1>
              IT/MIS Asset Management System
            </h1>

            <p>
              Select a section to continue.
            </p>

          </div>


          <div className="generic-grid">

            {selectedSystem.sections.map(
              section => (

                <button
                  key={
                    section
                  }
                  type="button"
                  className="generic-card"
                  onClick={() =>
                    openSection(
                      section
                    )
                  }
                >
                  {section}
                </button>

              )
            )}

          </div>

        </main>

      </div>
    );
  }


  /* =====================================================
     OTHER SYSTEM MENU
     ===================================================== */

  if (
    selectedSystem
  ) {

    return (
      <div className="app">

        <header className="brand-header">

          <div className="brand-header-inner">

            <h2>
              Governance System
            </h2>

            <p>
              IT/MIS Governance Administration
            </p>

          </div>

        </header>


        <main className="module-main">

          <button
            type="button"
            className="module-back-button"
            onClick={
              goHome
            }
          >
            ← Back
          </button>


          <div className="module-heading">

            <h1>
              {selectedSystem.title}
            </h1>

            <p>
              Select a section to continue.
            </p>

          </div>


          <div className="generic-grid">

            {selectedSystem.sections.map(
              section => (

                <button
                  key={
                    section
                  }
                  type="button"
                  className="generic-card"
                  onClick={() =>
                    openSection(
                      section
                    )
                  }
                >
                  {section}
                </button>

              )
            )}

          </div>

        </main>

      </div>
    );
  }


  /* =====================================================
     HOME
     ===================================================== */

  return (
    <div className="app">

      <header className="brand-header">

        <div className="brand-header-inner">

          <h2>
            Governance System
          </h2>

          <p>
            IT/MIS Governance Administration
          </p>

        </div>

      </header>


      <main className="home-main">

        <div className="page-intro">

          <h1>
            Access &amp; IT/MIS
            Governance Systems
          </h1>

          <p>
            Select one system to continue.
          </p>

        </div>


        <div className="systems-grid">

          {governanceModules.map(
            system => (

              <button
                key={
                  system.id
                }
                type="button"
                className="system-card"
                onClick={() =>
                  openSystem(
                    system
                  )
                }
              >

                <h3>
                  {system.cardTitle}
                </h3>

                <p>
                  {system.cardSubtitle}
                </p>

              </button>

            )
          )}

        </div>

      </main>

    </div>
  );
}


export default App;