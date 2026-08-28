import {
  useEffect,
  useState,
} from "react";

import {
  createSecurityIncident,
  getSecurityIncidents,
  removeSecurityIncident,
  type SecurityIncidentRecord,
} from "../services/securityIncidentService";

import "./SecurityIncidentsPage.css";


type SecurityIncidentsPageProps = {
  onBack: () => void;
};


type SecurityIncidentDraft = {
  incidentReference: string;

  incidentDate: string;

  incidentTime: string;

  description: string;

  affectedSystems: string;

  severity: string;

  responsibleOfficer: string;

  rootCause: string;

  correctiveActionsTaken: string;

  resolutionSignOff: string;
};


function createEmptyIncident():
SecurityIncidentDraft {

  return {
    incidentReference: "",

    incidentDate: "",

    incidentTime: "",

    description: "",

    affectedSystems: "",

    severity: "",

    responsibleOfficer: "",

    rootCause: "",

    correctiveActionsTaken: "",

    resolutionSignOff: "",
  };
}


/* =========================================================
   FORMAT DATE
   ========================================================= */

function formatDate(
  value: string
): string {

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


/* =========================================================
   FORMAT TIME
   ========================================================= */

function formatTime(
  value: string
): string {

  if (!value) {

    return "";
  }


  const [
    hourText,
    minuteText,
  ] =
    value.split(":");


  const hour =
    Number(
      hourText
    );


  const minute =
    Number(
      minuteText
    );


  if (
    Number.isNaN(
      hour
    ) ||
    Number.isNaN(
      minute
    )
  ) {

    return value;
  }


  const period =
    hour >= 12
      ? "PM"
      : "AM";


  const displayHour =
    hour % 12 === 0
      ? 12
      : hour % 12;


  return `${displayHour}:${String(
    minute
  ).padStart(
    2,
    "0"
  )} ${period}`;
}


/* =========================================================
   PAGE
   ========================================================= */

function SecurityIncidentsPage({
  onBack,
}: SecurityIncidentsPageProps) {

  const [
    incidents,
    setIncidents,
  ] = useState<
    SecurityIncidentRecord[]
  >([]);


  const [
    draft,
    setDraft,
  ] = useState<
    SecurityIncidentDraft | null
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
    removingId,
    setRemovingId,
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
     LOAD FROM DATABASE
     ====================================================== */

  useEffect(() => {

    async function loadIncidents() {

      try {

        setLoading(
          true
        );


        setError(
          ""
        );


        const records =
          await getSecurityIncidents();


        setIncidents(
          records
        );


      } catch (
        loadError
      ) {

        console.error(
          loadError
        );


        setError(
          "Unable to load Security Incidents."
        );

      } finally {

        setLoading(
          false
        );
      }
    }


    loadIncidents();

  }, []);


  /* ======================================================
     OPEN / CLOSE
     ====================================================== */

  function openAddRecord() {

    setDraft(
      createEmptyIncident()
    );


    setError(
      ""
    );


    setSuccessMessage(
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
  }


  /* ======================================================
     UPDATE FIELD
     ====================================================== */

  function updateDraft(
    field:
      keyof SecurityIncidentDraft,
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
     VALIDATE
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
        .incidentReference
        .trim()
    ) {

      return (
        "Incident Reference is required."
      );
    }


    if (
      !draft.incidentDate
    ) {

      return (
        "Date is required."
      );
    }


    if (
      !draft.incidentTime
    ) {

      return (
        "Time is required."
      );
    }


    if (
      !draft.description.trim()
    ) {

      return (
        "Description is required."
      );
    }


    if (
      !draft
        .affectedSystems
        .trim()
    ) {

      return (
        "Affected Systems is required."
      );
    }


    if (
      !draft.severity.trim()
    ) {

      return (
        "Severity is required."
      );
    }


    if (
      !draft
        .responsibleOfficer
        .trim()
    ) {

      return (
        "Responsible Officer is required."
      );
    }


    if (
      !draft.rootCause.trim()
    ) {

      return (
        "Root Cause is required."
      );
    }


    if (
      !draft
        .correctiveActionsTaken
        .trim()
    ) {

      return (
        "Corrective Actions Taken is required."
      );
    }


    if (
      !draft
        .resolutionSignOff
        .trim()
    ) {

      return (
        "Resolution / Sign-Off is required."
      );
    }


    return null;
  }


  /* ======================================================
     SAVE TO DATABASE
     ====================================================== */

  async function saveIncident() {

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


      /*
       * Affected Systems remains a normal text field.
       *
       * Example:
       * D365 ERP
       *
       * becomes:
       * ["D365 ERP"]
       *
       * Example:
       * D365 ERP, Other System
       *
       * becomes:
       * ["D365 ERP", "Other System"]
       */

      const affectedSystems =
        draft
          .affectedSystems
          .split(",")
          .map(
            value =>
              value.trim()
          )
          .filter(
            value =>
              value !== ""
          );


      const saved =
        await createSecurityIncident(
          {
            incidentReference:
              draft
                .incidentReference
                .trim(),

            incidentDate:
              draft.incidentDate,

            incidentTime:
              draft.incidentTime,

            description:
              draft
                .description
                .trim(),

            affectedSystems,

            severity:
              draft
                .severity
                .trim(),

            responsibleOfficer:
              draft
                .responsibleOfficer
                .trim(),

            rootCause:
              draft
                .rootCause
                .trim(),

            correctiveActionsTaken:
              draft
                .correctiveActionsTaken
                .trim(),

            resolutionSignOff:
              draft
                .resolutionSignOff
                .trim(),
          }
        );


      setIncidents(
        current => [
          saved,

          ...current,
        ]
      );


      setDraft(
        null
      );


      setSuccessMessage(
        "Security incident saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save Security Incident."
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
    incident:
      SecurityIncidentRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove "${incident.incidentReference}" from the active table?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setRemovingId(
        incident
          .securityIncidentId
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      await removeSecurityIncident(
        incident
          .securityIncidentId
      );


      setIncidents(
        current =>
          current.filter(
            item =>
              item.securityIncidentId !==
              incident.securityIncidentId
          )
      );


      setSuccessMessage(
        "Record removed."
      );


    } catch (
      removeError
    ) {

      console.error(
        removeError
      );


      setError(
        "Unable to remove Security Incident."
      );

    } finally {

      setRemovingId(
        null
      );
    }
  }


  /* ======================================================
     PAGE
     ====================================================== */

  return (
    <div className="security-page">

      <div className="security-container">

        <button
          type="button"
          className="security-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="security-header">

          <h1>
            IT/MIS Security Incidents Log
          </h1>


          <button
            type="button"
            className="security-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="security-error">

            {error}

          </div>

        )}


        {successMessage && (

          <div className="security-success">

            {successMessage}

          </div>

        )}


        <div className="security-table-card">

          {loading ? (

            <div className="security-loading">

              Loading records...

            </div>

          ) : (

            <table className="security-table">

              <thead>

                <tr>

                  <th>
                    Incident Reference
                  </th>

                  <th>
                    Date/Time
                  </th>

                  <th>
                    Description
                  </th>

                  <th>
                    Affected Systems
                  </th>

                  <th>
                    Severity
                  </th>

                  <th>
                    Responsible Officer
                  </th>

                  <th>
                    Root Cause
                  </th>

                  <th>
                    Corrective Actions Taken
                  </th>

                  <th>
                    Resolution / Sign-Off
                  </th>

                </tr>

              </thead>


              <tbody>

                {incidents.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        9
                      }
                      className="security-empty-row"
                    >
                      No security incidents recorded.
                    </td>

                  </tr>

                ) : (

                  incidents.map(
                    incident => (

                      <tr
                        key={
                          incident
                            .securityIncidentId
                        }
                      >

                        <td>

                          {incident
                            .incidentReference ||
                            "–"}

                        </td>


                        <td>

                          {formatDate(
                            incident.incidentDate
                          )}


                          {incident.incidentTime
                            ? ` • ${formatTime(
                                incident.incidentTime
                              )}`
                            : ""}

                        </td>


                        <td>

                          {incident.description ||
                            "–"}

                        </td>


                        <td>

                          {incident
                            .affectedSystems
                            .length >
                          0
                            ? incident
                                .affectedSystems
                                .join(
                                  ", "
                                )
                            : "–"}

                        </td>


                        <td>

                          {incident.severity ||
                            "–"}

                        </td>


                        <td>

                          {incident
                            .responsibleOfficer ||
                            "–"}

                        </td>


                        <td>

                          {incident.rootCause ||
                            "–"}

                        </td>


                        <td>

                          {incident
                            .correctiveActionsTaken ||
                            "–"}

                        </td>


                        <td>

                          <div className="resolution-signoff-cell">

                            <span>

                              {incident
                                .resolutionSignOff ||
                                "–"}

                            </span>


                            <button
                              type="button"
                              className="security-remove-button"
                              disabled={
                                removingId ===
                                incident
                                  .securityIncidentId
                              }
                              onClick={() =>
                                handleRemove(
                                  incident
                                )
                              }
                            >

                              {removingId ===
                              incident
                                .securityIncidentId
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


      {/* ===================================================
          ADD RECORD
          =================================================== */}

      {draft && (

        <div className="security-modal-overlay">

          <div className="security-modal">

            <div className="security-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="security-modal-close"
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

              <div className="security-error">

                {error}

              </div>

            )}


            <div className="security-form-grid">

              {/* INCIDENT REFERENCE */}

              <div className="security-form-field">

                <label>
                  Incident Reference
                </label>


                <input
                  type="text"
                  value={
                    draft
                      .incidentReference
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "incidentReference",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* DATE / TIME */}

              <div className="security-form-field">

                <label>
                  Date/Time
                </label>


                <div className="security-date-time-row">

                  <input
                    type="date"
                    value={
                      draft.incidentDate
                    }
                    onChange={
                      event =>
                        updateDraft(
                          "incidentDate",
                          event.target.value
                        )
                    }
                  />


                  <input
                    type="time"
                    value={
                      draft.incidentTime
                    }
                    onChange={
                      event =>
                        updateDraft(
                          "incidentTime",
                          event.target.value
                        )
                    }
                  />

                </div>


                {draft.incidentDate && (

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
                      draft.incidentDate
                    )}

                    {draft.incidentTime
                      ? ` • ${formatTime(
                          draft.incidentTime
                        )}`
                      : ""}

                  </span>

                )}

              </div>


              {/* DESCRIPTION */}

              <div className="security-form-field security-form-field-wide">

                <label>
                  Description
                </label>


                <textarea
                  value={
                    draft.description
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "description",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* AFFECTED SYSTEMS */}

              <div className="security-form-field security-form-field-wide">

                <label>
                  Affected Systems
                </label>


                <input
                  type="text"
                  value={
                    draft.affectedSystems
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "affectedSystems",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* SEVERITY */}

              <div className="security-form-field">

                <label>
                  Severity
                </label>


                <input
                  type="text"
                  value={
                    draft.severity
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "severity",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* RESPONSIBLE OFFICER */}

              <div className="security-form-field">

                <label>
                  Responsible Officer
                </label>


                <input
                  type="text"
                  value={
                    draft
                      .responsibleOfficer
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "responsibleOfficer",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* ROOT CAUSE */}

              <div className="security-form-field security-form-field-wide">

                <label>
                  Root Cause
                </label>


                <textarea
                  value={
                    draft.rootCause
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "rootCause",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* CORRECTIVE ACTIONS */}

              <div className="security-form-field security-form-field-wide">

                <label>
                  Corrective Actions Taken
                </label>


                <textarea
                  value={
                    draft
                      .correctiveActionsTaken
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "correctiveActionsTaken",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* RESOLUTION / SIGN-OFF */}

              <div className="security-form-field security-form-field-wide">

                <label>
                  Resolution / Sign-Off
                </label>


                <textarea
                  value={
                    draft
                      .resolutionSignOff
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "resolutionSignOff",
                        event.target.value
                      )
                  }
                />

              </div>

            </div>


            <div className="security-modal-actions">

              <button
                type="button"
                className="security-cancel-button"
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
                className="security-submit-button"
                onClick={
                  saveIncident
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


export default SecurityIncidentsPage;