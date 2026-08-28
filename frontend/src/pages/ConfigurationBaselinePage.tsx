import { useEffect, useState } from "react";

import {
  getUarfEnvironments,
  getUarfScopes,
  getUarfSystems,
} from "../services/uarfReferenceService";

import {
  createConfigurationBaselineRecord,
  getConfigurationBaselineRecords,
  removeConfigurationBaselineRecord,
  type ConfigurationBaselineRecord,
} from "../services/configurationBaselineService";

import "./ConfigurationBaselinePage.css";


type Props = {
  onBack: () => void;
};


type Draft = {
  configurationItemName: string;
  uniqueId: string;
  module: string;
  environments: string[];
  effectiveDate: string;
  approvalRef: string;
  configurationValues: string;
};


function emptyDraft(): Draft {
  return {
    configurationItemName: "",
    uniqueId: "",
    module: "",
    environments: [],
    effectiveDate: "",
    approvalRef: "",
    configurationValues: "",
  };
}


/* =========================================================
   FORMAT DATE
   ========================================================= */

function formatDate(
  value: string | null
) {

  if (!value) {
    return "–";
  }


  const [
    year,
    month,
    day,
  ] =
    value
      .split("-")
      .map(Number);


  if (
    !year ||
    !month ||
    !day
  ) {
    return value;
  }


  const date =
    new Date(
      year,
      month - 1,
      day
    );


  return date.toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );
}


export default function ConfigurationBaselinePage({
  onBack,
}: Props) {

  const [
    records,
    setRecords,
  ] = useState<
    ConfigurationBaselineRecord[]
  >([]);


  const [
    draft,
    setDraft,
  ] = useState<Draft | null>(
    null
  );


  const [
    environmentOptions,
    setEnvironmentOptions,
  ] = useState<string[]>([]);


  const [
    environmentDropdownOpen,
    setEnvironmentDropdownOpen,
  ] = useState(false);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    saving,
    setSaving,
  ] = useState(false);


  const [
    removingId,
    setRemovingId,
  ] = useState<number | null>(
    null
  );


  const [
    error,
    setError,
  ] = useState("");


  const [
    success,
    setSuccess,
  ] = useState("");


  /* ======================================================
     LOAD DATABASE RECORDS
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
          await getConfigurationBaselineRecords();


        setRecords(
          data
        );


      } catch (
        err
      ) {

        console.error(
          err
        );


        setError(
          "Unable to load Configuration Baseline Register."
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
     LOAD ENVIRONMENTS FROM SYSTEM SCOPE
     ====================================================== */

  useEffect(() => {

    async function loadEnvironments() {

      try {

        const systems =
          await getUarfSystems();


        const allValues =
          new Set<string>();


        for (
          const system of systems
        ) {

          const scopes =
            await getUarfScopes(
              system.id
            );


          for (
            const scope of scopes
          ) {

            const environments =
              await getUarfEnvironments(
                system.id,
                scope.code
              );


            environments.forEach(
              environment => {

                const value =
                  (
                    environment.name ||
                    environment.code
                  ).trim();


                if (value) {

                  allValues.add(
                    value
                  );
                }
              }
            );
          }
        }


        setEnvironmentOptions(
          Array.from(
            allValues
          ).sort()
        );


      } catch (
        err
      ) {

        console.error(
          err
        );
      }
    }


    loadEnvironments();

  }, []);


  /* ======================================================
     MODAL
     ====================================================== */

  function openAddRecord() {

    setDraft(
      emptyDraft()
    );


    setEnvironmentDropdownOpen(
      false
    );


    setError(
      ""
    );


    setSuccess(
      ""
    );
  }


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


    setEnvironmentDropdownOpen(
      false
    );
  }


  /* ======================================================
     TEXT FIELDS
     ====================================================== */

  function updateText(
    field:
      | "configurationItemName"
      | "uniqueId"
      | "module"
      | "approvalRef"
      | "configurationValues",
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
     EFFECTIVE DATE
     ====================================================== */

  function updateEffectiveDate(
    value: string
  ) {

    setDraft(
      current => {

        if (!current) {

          return current;
        }


        return {
          ...current,

          effectiveDate:
            value,
        };
      }
    );


    setError(
      ""
    );
  }


  /* ======================================================
     ENVIRONMENT
     ====================================================== */

  function toggleEnvironment(
    environment: string
  ) {

    setDraft(
      current => {

        if (!current) {

          return current;
        }


        const exists =
          current.environments.includes(
            environment
          );


        return {
          ...current,

          environments:
            exists
              ? current.environments.filter(
                  value =>
                    value !==
                    environment
                )
              : [
                  ...current.environments,

                  environment,
                ],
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

  function validate() {

    if (!draft) {

      return (
        "No record is open."
      );
    }


    if (
      !draft
        .configurationItemName
        .trim()
    ) {

      return (
        "Configuration Item Name is required."
      );
    }


    if (
      !draft
        .uniqueId
        .trim()
    ) {

      return (
        "Unique ID is required."
      );
    }


    if (
      !draft
        .module
        .trim()
    ) {

      return (
        "Module is required."
      );
    }


    if (
      draft.environments.length ===
      0
    ) {

      return (
        "Environment is required."
      );
    }


    if (
      !draft.effectiveDate
    ) {

      return (
        "Effective Date is required."
      );
    }


    if (
      !draft
        .approvalRef
        .trim()
    ) {

      return (
        "Approval Ref is required."
      );
    }


    if (
      !draft
        .configurationValues
        .trim()
    ) {

      return (
        "Configuration Values is required."
      );
    }


    return null;
  }


  /* ======================================================
     SAVE
     ====================================================== */

  async function saveRecord() {

    const validationError =
      validate();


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


      setSuccess(
        ""
      );


      const saved =
        await createConfigurationBaselineRecord(
          {
            configurationItemName:
              draft
                .configurationItemName
                .trim(),

            uniqueId:
              draft
                .uniqueId
                .trim(),

            module:
              draft
                .module
                .trim(),

            environments:
              draft.environments,

            effectiveDate:
              draft.effectiveDate,

            approvalRef:
              draft
                .approvalRef
                .trim(),

            configurationValues:
              draft
                .configurationValues
                .trim(),
          }
        );


      setRecords(
        current => [
          saved,

          ...current,
        ]
      );


      setDraft(
        null
      );


      setEnvironmentDropdownOpen(
        false
      );


      setSuccess(
        "Configuration record saved successfully."
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to save Configuration Baseline record."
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

  async function removeRecord(
    record:
      ConfigurationBaselineRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove "${record.configurationItemName}" from the active table?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setRemovingId(
        record.configurationBaselineId
      );


      setError(
        ""
      );


      setSuccess(
        ""
      );


      await removeConfigurationBaselineRecord(
        record.configurationBaselineId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item.configurationBaselineId !==
              record.configurationBaselineId
          )
      );


      setSuccess(
        "Configuration record removed."
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to remove Configuration Baseline record."
      );

    } finally {

      setRemovingId(
        null
      );
    }
  }


  return (
    <div className="configuration-page">

      <div className="configuration-container">

        <button
          type="button"
          className="configuration-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="configuration-header">

          <div>

            <p className="configuration-eyebrow">
              GOVERNANCE SYSTEM
            </p>


            <h1>
              Configuration Baseline Register
            </h1>


            <p className="configuration-subtitle">
              Approved configuration baseline records.
            </p>

          </div>


          <button
            type="button"
            className="configuration-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="configuration-error">

            {error}

          </div>

        )}


        {success && (

          <div className="configuration-success">

            {success}

          </div>

        )}


        {/* ===============================================
            TABLE
            =============================================== */}

        <div className="configuration-table-card">

          {loading ? (

            <div className="configuration-loading">

              Loading records...

            </div>

          ) : (

            <table className="configuration-table">

              <thead>

                <tr>

                  <th>
                    Configuration Item Name
                  </th>

                  <th>
                    Unique ID
                  </th>

                  <th>
                    Module
                  </th>

                  <th>
                    Environment
                  </th>

                  <th>
                    Effective Date
                  </th>

                  <th>
                    Approval Ref
                  </th>

                  <th>
                    Configuration Values
                  </th>

                </tr>

              </thead>


              <tbody>

                {records.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        7
                      }
                      className="configuration-empty-row"
                    >
                      No configuration baseline records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record.configurationBaselineId
                        }
                      >

                        <td>

                          {record.configurationItemName ||
                            "–"}

                        </td>


                        <td>

                          {record.uniqueId ||
                            "–"}

                        </td>


                        <td>

                          {record.module ||
                            "–"}

                        </td>


                        <td>

                          {record
                            .environments
                            ?.length
                            ? record.environments.join(
                                ", "
                              )
                            : "–"}

                        </td>


                        <td>

                          {formatDate(
                            record.effectiveDate
                          )}

                        </td>


                        <td>

                          {record.approvalRef ||
                            "–"}

                        </td>


                        <td>

                          <div className="configuration-values-cell">

                            <span>

                              {record.configurationValues ||
                                "–"}

                            </span>


                            <button
                              type="button"
                              className="configuration-remove-button"
                              disabled={
                                removingId ===
                                record.configurationBaselineId
                              }
                              onClick={() =>
                                removeRecord(
                                  record
                                )
                              }
                            >

                              {removingId ===
                              record.configurationBaselineId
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


      {/* ===============================================
          ADD RECORD POPUP
          =============================================== */}

      {draft && (

        <div className="configuration-modal-overlay">

          <div className="configuration-modal">

            <div className="configuration-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="configuration-modal-close"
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

              <div className="configuration-error">

                {error}

              </div>

            )}


            <div className="configuration-form-grid">

              {/* ITEM NAME */}

              <div className="configuration-form-field">

                <label>
                  Configuration Item Name
                </label>


                <input
                  type="text"
                  value={
                    draft.configurationItemName
                  }
                  onChange={
                    event =>
                      updateText(
                        "configurationItemName",
                        event.target.value
                      )
                  }
                  placeholder="Enter item name"
                />

              </div>


              {/* UNIQUE ID */}

              <div className="configuration-form-field">

                <label>
                  Unique ID
                </label>


                <input
                  type="text"
                  value={
                    draft.uniqueId
                  }
                  onChange={
                    event =>
                      updateText(
                        "uniqueId",
                        event.target.value
                      )
                  }
                  placeholder="Enter unique ID"
                />

              </div>


              {/* MODULE */}

              <div className="configuration-form-field">

                <label>
                  Module
                </label>


                <input
                  type="text"
                  value={
                    draft.module
                  }
                  onChange={
                    event =>
                      updateText(
                        "module",
                        event.target.value
                      )
                  }
                  placeholder="Enter module"
                />

              </div>


              {/* ENVIRONMENT */}

              <div className="configuration-form-field">

                <label>
                  Environment
                </label>


                <div className="configuration-environment-select">

                  <button
                    type="button"
                    className="configuration-environment-button"
                    onClick={() =>
                      setEnvironmentDropdownOpen(
                        current =>
                          !current
                      )
                    }
                  >

                    <span>

                      {draft.environments.length
                        ? draft.environments.join(
                            ", "
                          )
                        : "Select environments"}

                    </span>


                    <span>
                      ▾
                    </span>

                  </button>


                  {environmentDropdownOpen && (

                    <div className="configuration-environment-dropdown">

                      {environmentOptions.length ===
                      0 ? (

                        <div className="configuration-environment-empty">

                          No environments found.

                        </div>

                      ) : (

                        environmentOptions.map(
                          environment => (

                            <label
                              key={
                                environment
                              }
                              className="configuration-environment-option"
                            >

                              <input
                                type="checkbox"
                                checked={
                                  draft.environments.includes(
                                    environment
                                  )
                                }
                                onChange={() =>
                                  toggleEnvironment(
                                    environment
                                  )
                                }
                              />


                              <span>
                                {environment}
                              </span>

                            </label>

                          )
                        )

                      )}

                    </div>

                  )}

                </div>

              </div>


              {/* EFFECTIVE DATE */}

              <div className="configuration-form-field configuration-form-field-wide">

                <label>
                  Effective Date
                </label>


                <input
                  type="date"
                  value={
                    draft.effectiveDate
                  }
                  onChange={
                    event =>
                      updateEffectiveDate(
                        event.target.value
                      )
                  }
                />


                {draft.effectiveDate && (

                  <span
                    style={{
                      marginTop: "7px",
                      display: "block",
                      color: "#64748b",
                      fontSize: "12px",
                    }}
                  >

                    Selected:{" "}
                    {formatDate(
                      draft.effectiveDate
                    )}

                  </span>

                )}

              </div>


              {/* APPROVAL */}

              <div className="configuration-form-field configuration-form-field-wide">

                <label>
                  Approval Ref
                </label>


                <input
                  type="text"
                  value={
                    draft.approvalRef
                  }
                  onChange={
                    event =>
                      updateText(
                        "approvalRef",
                        event.target.value
                      )
                  }
                  placeholder="Enter approval reference"
                />

              </div>


              {/* VALUES */}

              <div className="configuration-form-field configuration-form-field-wide">

                <label>
                  Configuration Values
                </label>


                <textarea
                  value={
                    draft.configurationValues
                  }
                  onChange={
                    event =>
                      updateText(
                        "configurationValues",
                        event.target.value
                      )
                  }
                  placeholder="Enter configuration values"
                />

              </div>

            </div>


            <div className="configuration-modal-actions">

              <button
                type="button"
                className="configuration-cancel-button"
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
                className="configuration-submit-button"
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