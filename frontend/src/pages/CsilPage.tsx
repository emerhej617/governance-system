import {
  useEffect,
  useState,
} from "react";

import {
  getCsilSystems,
  type CsilSystem,
} from "../services/csilService";

import "./CsilPage.css";

type CsilPageProps = {
  onBack: () => void;
};

function displayValue(
  value:
    | string
    | null
    | undefined
) {
  if (
    value === null ||
    value === undefined ||
    value.trim() === ""
  ) {
    return "—";
  }

  return value;
}

function formatDate(
  value:
    | string
    | null
    | undefined
) {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  const year =
    date.getFullYear();

  const month =
    String(
      date.getMonth() + 1
    ).padStart(2, "0");

  const day =
    String(
      date.getDate()
    ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function CsilPage({
  onBack,
}: CsilPageProps) {
  const [
    systems,
    setSystems,
  ] = useState<CsilSystem[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  async function loadSystems() {
    try {
      setLoading(true);
      setError("");

      const data =
        await getCsilSystems();

      setSystems(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load CSIL data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSystems();
  }, []);

  return (
    <div className="csil-page">
      <div className="csil-container">

        <button
          type="button"
          className="csil-back-button"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="csil-header">

          <div>
            <p className="csil-eyebrow">
              UARF
            </p>

            <h1>
              Computerized Systems
              Inventory List (CSIL)
            </h1>
          </div>

          <button
            type="button"
            className="csil-add-button"
          >
            + Add System
          </button>

        </div>

        {error && (
          <div className="csil-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="csil-message">
            Loading CSIL...
          </div>
        ) : (
          <div className="csil-table-card">

            <div className="csil-table-scroll">

              <table className="csil-table">

                <thead>
                  <tr>
                    <th>System</th>

                    <th>
                      Business Owner
                    </th>

                    <th>
                      System Owner
                    </th>

                    <th>
                      Data Steward
                    </th>

                    <th>
                      Go Live
                    </th>

                    <th>
                      Password Policy
                    </th>

                    <th>MFA</th>

                    <th>Backup</th>
                  </tr>
                </thead>

                <tbody>

                  {systems.length === 0 ? (

                    <tr>
                      <td
                        colSpan={8}
                        className="csil-empty"
                      >
                        No systems found.
                      </td>
                    </tr>

                  ) : (

                    systems.map(
                      (system) => (

                        <tr
                          key={
                            system.systemId
                          }
                        >

                          <td>
                            <strong className="csil-system-name">
                              {
                                system.systemName
                              }
                            </strong>
                          </td>

                          <td>
                            {displayValue(
                              system.businessOwnerName
                            )}
                          </td>

                          <td>
                            {displayValue(
                              system.systemOwnerName
                            )}
                          </td>

                          <td>
                            {displayValue(
                              system.dataStewardName
                            )}
                          </td>

                          <td>
                            {formatDate(
                              system.goLiveDate
                            )}
                          </td>

                          <td>
                            {displayValue(
                              system.passwordPolicyName
                            )}
                          </td>

                          <td>
                            <span className="csil-status">
                              {system.mfaEnabled
                                ? "Yes"
                                : "No"}
                            </span>
                          </td>

                          <td>
                            {displayValue(
                              system.backupStrategy
                            )}
                          </td>

                        </tr>
                      )
                    )

                  )}

                </tbody>

              </table>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default CsilPage;