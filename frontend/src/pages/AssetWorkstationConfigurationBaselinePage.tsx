import {
  useEffect,
  useState,
} from "react";

import {
  createAssetWorkstationConfigurationBaselineRecord,
  deleteAssetWorkstationConfigurationBaselineRecord,
  getAssetWorkstationConfigurationBaselineRecords,
  type AssetWorkstationConfigurationBaselineRecord,
} from "../services/assetWorkstationConfigurationBaselineService";

import "./AssetWorkstationConfigurationBaselinePage.css";


type Props = {
  onBack: () => void;
};


type Draft = {
  approvedLicensedOperatingSystem: string;

  domainMembership: string;

  securityPolicyEnforcement: string;

  approvedAntivirus: string;

  deploymentApprovedStandardApplications: string;

  automatedBackupAgentsConfiguration: string;
};


function createEmptyDraft():
Draft {

  return {
    approvedLicensedOperatingSystem: "",

    domainMembership: "",

    securityPolicyEnforcement: "",

    approvedAntivirus: "",

    deploymentApprovedStandardApplications: "",

    automatedBackupAgentsConfiguration: "",
  };
}


export default function
AssetWorkstationConfigurationBaselinePage({
  onBack,
}: Props) {

  const [
    records,
    setRecords,
  ] = useState<
    AssetWorkstationConfigurationBaselineRecord[]
  >([]);


  const [
    draft,
    setDraft,
  ] = useState<
    Draft | null
  >(null);


  const [
    loading,
    setLoading,
  ] = useState(
    true
  );


  const [
    saving,
    setSaving,
  ] = useState(
    false
  );


  const [
    deletingId,
    setDeletingId,
  ] = useState<
    number | null
  >(null);


  const [
    error,
    setError,
  ] = useState("");


  const [
    successMessage,
    setSuccessMessage,
  ] = useState("");


  /* ======================================================
     LOAD RECORDS
     ====================================================== */

  useEffect(() => {

    async function loadRecords() {

      try {

        setLoading(
          true
        );


        setError(
          ""
        );


        const data =
          await getAssetWorkstationConfigurationBaselineRecords();


        setRecords(
          data
        );


      } catch (
        loadError
      ) {

        console.error(
          loadError
        );


        setError(
          "Unable to load Workstation Configuration Baseline records."
        );

      } finally {

        setLoading(
          false
        );
      }
    }


    loadRecords();

  }, []);


  /* ======================================================
     OPEN ADD RECORD
     ====================================================== */

  function openAddRecord() {

    setDraft(
      createEmptyDraft()
    );


    setError(
      ""
    );


    setSuccessMessage(
      ""
    );
  }


  /* ======================================================
     CLOSE MODAL
     ====================================================== */

  function closeModal() {

    if (saving) {

      return;
    }


    setDraft(
      null
    );


    setError(
      ""
    );
  }


  /* ======================================================
     UPDATE DRAFT
     ====================================================== */

  function updateDraft(
    field:
      keyof Draft,
    value: string
  ) {

    setDraft(
      current => {

        if (!current) {

          return current;
        }


        return {
          ...current,

          [field]:
            value,
        };
      }
    );


    setError(
      ""
    );
  }


  /* ======================================================
     VALIDATION
     ====================================================== */

  function validateDraft():
  string | null {

    if (!draft) {

      return (
        "No record is open."
      );
    }


    if (
      !draft
        .approvedLicensedOperatingSystem
        .trim()
    ) {

      return (
        "Approved and licensed Operating system is required."
      );
    }


    if (
      !draft
        .domainMembership
        .trim()
    ) {

      return (
        "Domain Membership is required."
      );
    }


    if (
      !draft
        .securityPolicyEnforcement
        .trim()
    ) {

      return (
        "Security Policy Enforcement is required."
      );
    }


    if (
      !draft
        .approvedAntivirus
        .trim()
    ) {

      return (
        "Approved Antivirus is required."
      );
    }


    if (
      !draft
        .deploymentApprovedStandardApplications
        .trim()
    ) {

      return (
        "Deployment of Approved Standard Applications is required."
      );
    }


    if (
      !draft
        .automatedBackupAgentsConfiguration
        .trim()
    ) {

      return (
        "Configuration of Automated Backup Agents where required is required."
      );
    }


    return null;
  }


  /* ======================================================
     SAVE
     ====================================================== */

  async function saveRecord() {

    const validationError =
      validateDraft();


    if (
      validationError
    ) {

      setError(
        validationError
      );

      return;
    }


    if (!draft) {

      return;
    }


    try {

      setSaving(
        true
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      const saved =
        await createAssetWorkstationConfigurationBaselineRecord(
          {
            approvedLicensedOperatingSystem:
              draft
                .approvedLicensedOperatingSystem
                .trim(),

            domainMembership:
              draft
                .domainMembership
                .trim(),

            securityPolicyEnforcement:
              draft
                .securityPolicyEnforcement
                .trim(),

            approvedAntivirus:
              draft
                .approvedAntivirus
                .trim(),

            deploymentApprovedStandardApplications:
              draft
                .deploymentApprovedStandardApplications
                .trim(),

            automatedBackupAgentsConfiguration:
              draft
                .automatedBackupAgentsConfiguration
                .trim(),
          }
        );


      setRecords(
        current => [
          ...current,

          saved,
        ]
      );


      setDraft(
        null
      );


      setSuccessMessage(
        "Workstation Configuration Baseline record saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save Workstation Configuration Baseline record."
      );

    } finally {

      setSaving(
        false
      );
    }
  }


  /* ======================================================
     REMOVE
     ====================================================== */

  async function handleRemove(
    record:
      AssetWorkstationConfigurationBaselineRecord
  ) {

    const confirmed =
      window.confirm(
        "Remove this Workstation Configuration Baseline record?"
      );


    if (!confirmed) {

      return;
    }


    try {

      setDeletingId(
        record
          .assetWorkstationConfigurationBaselineId
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      await deleteAssetWorkstationConfigurationBaselineRecord(
        record
          .assetWorkstationConfigurationBaselineId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item
                .assetWorkstationConfigurationBaselineId !==
              record
                .assetWorkstationConfigurationBaselineId
          )
      );


      setSuccessMessage(
        "Workstation Configuration Baseline record removed."
      );


    } catch (
      deleteError
    ) {

      console.error(
        deleteError
      );


      setError(
        "Unable to remove Workstation Configuration Baseline record."
      );

    } finally {

      setDeletingId(
        null
      );
    }
  }


  return (
    <div className="workstation-baseline-page">

      <div className="workstation-baseline-container">

        <button
          type="button"
          className="workstation-baseline-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="workstation-baseline-header">

          <div>

            <p className="workstation-baseline-eyebrow">
              IT/MIS ASSET MANAGEMENT SYSTEM
            </p>


            <h1>
              Standard Workstation Configuration Baseline
            </h1>


            <p className="workstation-baseline-description">
              Applied by the Data Steward before any device is issued to a user.
            </p>

          </div>


          <button
            type="button"
            className="workstation-baseline-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="workstation-baseline-error">

            {error}

          </div>

        )}


        {successMessage && (

          <div className="workstation-baseline-success">

            {successMessage}

          </div>

        )}


        <div className="workstation-baseline-table-card">

          {loading ? (

            <div className="workstation-baseline-loading">

              Loading records...

            </div>

          ) : (

            <table className="workstation-baseline-table">

              <thead>

                <tr>

                  <th>
                    Approved and licensed Operating system
                  </th>

                  <th>
                    Domain Membership
                  </th>

                  <th>
                    Security Policy Enforcement
                  </th>

                  <th>
                    Approved Antivirus
                  </th>

                  <th>
                    Deployment of Approved Standard Applications
                  </th>

                  <th>
                    Configuration of Automated Backup Agents where required
                  </th>

                </tr>

              </thead>


              <tbody>

                {records.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        6
                      }
                      className="workstation-baseline-empty"
                    >
                      No Workstation Configuration Baseline records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record
                            .assetWorkstationConfigurationBaselineId
                        }
                      >

                        <td>
                          {
                            record
                              .approvedLicensedOperatingSystem
                          }
                        </td>


                        <td>
                          {
                            record
                              .domainMembership
                          }
                        </td>


                        <td>
                          {
                            record
                              .securityPolicyEnforcement
                          }
                        </td>


                        <td>
                          {
                            record
                              .approvedAntivirus
                          }
                        </td>


                        <td>
                          {
                            record
                              .deploymentApprovedStandardApplications
                          }
                        </td>


                        <td>

                          <div className="workstation-baseline-last-cell">

                            <span>

                              {
                                record
                                  .automatedBackupAgentsConfiguration
                              }

                            </span>


                            <button
                              type="button"
                              className="workstation-baseline-remove-button"
                              disabled={
                                deletingId ===
                                record
                                  .assetWorkstationConfigurationBaselineId
                              }
                              onClick={() =>
                                handleRemove(
                                  record
                                )
                              }
                            >

                              {deletingId ===
                              record
                                .assetWorkstationConfigurationBaselineId
                                ? "Removing..."
                                : "Remove"}

                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          )}

        </div>

      </div>


      {draft && (

        <div className="workstation-baseline-modal-overlay">

          <div className="workstation-baseline-modal">

            <div className="workstation-baseline-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="workstation-baseline-modal-close"
                onClick={
                  closeModal
                }
                disabled={
                  saving
                }
              >
                ×
              </button>

            </div>


            {error && (

              <div className="workstation-baseline-error">

                {error}

              </div>

            )}


            <div className="workstation-baseline-form">

              <div className="workstation-baseline-field">

                <label>
                  Approved and licensed Operating system
                </label>


                <textarea
                  value={
                    draft
                      .approvedLicensedOperatingSystem
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "approvedLicensedOperatingSystem",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="workstation-baseline-field">

                <label>
                  Domain Membership
                </label>


                <textarea
                  value={
                    draft
                      .domainMembership
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "domainMembership",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="workstation-baseline-field">

                <label>
                  Security Policy Enforcement
                </label>


                <textarea
                  value={
                    draft
                      .securityPolicyEnforcement
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "securityPolicyEnforcement",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="workstation-baseline-field">

                <label>
                  Approved Antivirus
                </label>


                <textarea
                  value={
                    draft
                      .approvedAntivirus
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "approvedAntivirus",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="workstation-baseline-field">

                <label>
                  Deployment of Approved Standard Applications
                </label>


                <textarea
                  value={
                    draft
                      .deploymentApprovedStandardApplications
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "deploymentApprovedStandardApplications",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="workstation-baseline-field">

                <label>
                  Configuration of Automated Backup Agents where required
                </label>


                <textarea
                  value={
                    draft
                      .automatedBackupAgentsConfiguration
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "automatedBackupAgentsConfiguration",
                        event.target.value
                      )
                  }
                />

              </div>

            </div>


            <div className="workstation-baseline-modal-actions">

              <button
                type="button"
                className="workstation-baseline-cancel-button"
                onClick={
                  closeModal
                }
                disabled={
                  saving
                }
              >
                Cancel
              </button>


              <button
                type="button"
                className="workstation-baseline-submit-button"
                onClick={
                  saveRecord
                }
                disabled={
                  saving
                }
              >

                {saving
                  ? "Saving..."
                  : "Add Record"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}