import {
  useEffect,
  useState,
} from "react";

import {
  createAssetUserAssignmentRecord,
  deleteAssetUserAssignmentRecord,
  getAssetUserAssignmentRecords,
  type AssetUserAssignmentRecord,
} from "../services/assetUserAssignmentService";

import "./AssetUserAssignmentPage.css";


type Props = {
  onBack: () => void;
};


type Draft = {
  assetTag: string;

  deviceDescription: string;

  assignedUser: string;

  department: string;

  assignmentDate: string;
};


type EquipmentIncidentRecord = {
  assetEquipmentManagementId: number;

  discrepanciesDamagesNonConformingGoods: string;

  procurementSupplierNotification: string;

  resolutionPriorToAcceptance: string;

  assetTag: string;

  amsRegistration: string;

  secureStorageLocation: string;
};


function createEmptyDraft():
Draft {

  return {
    assetTag: "",

    deviceDescription: "",

    assignedUser: "",

    department: "",

    assignmentDate: "",
  };
}


/* =========================================================
   FORMAT DATE
   ========================================================= */

function formatDate(
  value: string
): string {

  if (!value) {

    return "";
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
   PAGE
   ========================================================= */

export default function AssetUserAssignmentPage({
  onBack,
}: Props) {

  const [
    records,
    setRecords,
  ] = useState<
    AssetUserAssignmentRecord[]
  >([]);


  const [
    availableAssetTags,
    setAvailableAssetTags,
  ] = useState<string[]>(
    []
  );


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
     LOAD USER ASSIGNMENT RECORDS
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
          await getAssetUserAssignmentRecords();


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
          "Unable to load User Assignment records."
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
     LOAD ASSET TAGS FROM EQUIPMENT INCIDENT MANAGEMENT
     ====================================================== */

  useEffect(() => {

    async function loadAssetTags() {

      try {

        const response =
          await fetch(
            "http://localhost:8080/api/asset-equipment-management"
          );


        if (!response.ok) {

          throw new Error(
            "Unable to load Asset Tags."
          );
        }


        const data:
          EquipmentIncidentRecord[] =
            await response.json();


        const tags =
          data
            .map(
              record =>
                record.assetTag?.trim()
            )
            .filter(
              (
                assetTag
              ): assetTag is string =>
                Boolean(
                  assetTag
                )
            );


        const uniqueTags =
          Array.from(
            new Set(
              tags
            )
          );


        setAvailableAssetTags(
          uniqueTags
        );


      } catch (
        loadError
      ) {

        console.error(
          loadError
        );


        setAvailableAssetTags(
          []
        );
      }
    }


    loadAssetTags();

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
      !draft.assetTag.trim()
    ) {

      return (
        "Asset Tag is required."
      );
    }


    if (
      !draft.deviceDescription.trim()
    ) {

      return (
        "Device Description is required."
      );
    }


    if (
      !draft.assignedUser.trim()
    ) {

      return (
        "Assigned User is required."
      );
    }


    if (
      !draft.department.trim()
    ) {

      return (
        "Department is required."
      );
    }


    if (
      !draft.assignmentDate
    ) {

      return (
        "Assignment Date is required."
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
        await createAssetUserAssignmentRecord(
          {
            assetTag:
              draft
                .assetTag
                .trim(),

            deviceDescription:
              draft
                .deviceDescription
                .trim(),

            assignedUser:
              draft
                .assignedUser
                .trim(),

            department:
              draft
                .department
                .trim(),

            assignmentDate:
              draft.assignmentDate,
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
        "User Assignment record saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save User Assignment record."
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
      AssetUserAssignmentRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove assignment for "${record.assetTag}"?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setDeletingId(
        record.assetUserAssignmentId
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      await deleteAssetUserAssignmentRecord(
        record.assetUserAssignmentId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item.assetUserAssignmentId !==
              record.assetUserAssignmentId
          )
      );


      setSuccessMessage(
        "User Assignment record removed."
      );


    } catch (
      deleteError
    ) {

      console.error(
        deleteError
      );


      setError(
        "Unable to remove User Assignment record."
      );

    } finally {

      setDeletingId(
        null
      );
    }
  }


  return (
    <div className="user-assignment-page">

      <div className="user-assignment-container">

        <button
          type="button"
          className="user-assignment-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="user-assignment-header">

          <div>

            <p className="user-assignment-eyebrow">
              IT/MIS ASSET MANAGEMENT SYSTEM
            </p>


            <h1>
              User Assignment
            </h1>

          </div>


          <button
            type="button"
            className="user-assignment-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="user-assignment-error">

            {error}

          </div>

        )}


        {successMessage && (

          <div className="user-assignment-success">

            {successMessage}

          </div>

        )}


        <div className="user-assignment-table-card">

          {loading ? (

            <div className="user-assignment-loading">

              Loading records...

            </div>

          ) : (

            <table className="user-assignment-table">

              <thead>

                <tr>

                  <th>
                    Asset Tag
                  </th>

                  <th>
                    Device Description
                  </th>

                  <th>
                    Assigned User
                  </th>

                  <th>
                    Department
                  </th>

                  <th>
                    Assignment Date
                  </th>

                </tr>

              </thead>


              <tbody>

                {records.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        5
                      }
                      className="user-assignment-empty"
                    >
                      No User Assignment records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record.assetUserAssignmentId
                        }
                      >

                        <td>
                          {
                            record.assetTag
                          }
                        </td>


                        <td>
                          {
                            record.deviceDescription
                          }
                        </td>


                        <td>
                          {
                            record.assignedUser
                          }
                        </td>


                        <td>
                          {
                            record.department
                          }
                        </td>


                        <td>

                          <div className="user-assignment-date-cell">

                            <span>

                              {
                                formatDate(
                                  record.assignmentDate
                                )
                              }

                            </span>


                            <button
                              type="button"
                              className="user-assignment-remove-button"
                              disabled={
                                deletingId ===
                                record.assetUserAssignmentId
                              }
                              onClick={() =>
                                handleRemove(
                                  record
                                )
                              }
                            >

                              {deletingId ===
                              record.assetUserAssignmentId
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
          ADD RECORD MODAL
          =================================================== */}

      {draft && (

        <div className="user-assignment-modal-overlay">

          <div className="user-assignment-modal">

            <div className="user-assignment-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="user-assignment-modal-close"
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

              <div className="user-assignment-error">

                {error}

              </div>

            )}


            <div className="user-assignment-form">

              {/* ==========================================
                  ASSET TAG FROM EQUIPMENT INCIDENTS
                  ========================================== */}

              <div className="user-assignment-field">

                <label>
                  Asset Tag
                </label>


                <select
                  value={
                    draft.assetTag
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "assetTag",
                        event.target.value
                      )
                  }
                >

                  <option value="">
                    Select Asset Tag
                  </option>


                  {availableAssetTags.map(
                    assetTag => (

                      <option
                        key={
                          assetTag
                        }
                        value={
                          assetTag
                        }
                      >
                        {assetTag}
                      </option>

                    )
                  )}

                </select>


                {availableAssetTags.length ===
                  0 && (

                  <span className="user-assignment-field-note">

                    No Asset Tags are available in IT/MIS Equipment Incident Management.
                  </span>

                )}

              </div>


              <div className="user-assignment-field">

                <label>
                  Device Description
                </label>


                <textarea
                  value={
                    draft.deviceDescription
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "deviceDescription",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="user-assignment-field">

                <label>
                  Assigned User
                </label>


                <input
                  type="text"
                  value={
                    draft.assignedUser
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "assignedUser",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="user-assignment-field">

                <label>
                  Department
                </label>


                <input
                  type="text"
                  value={
                    draft.department
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "department",
                        event.target.value
                      )
                  }
                />

              </div>


              {/* ==========================================
                  CALENDAR DATE
                  ========================================== */}

              <div className="user-assignment-field">

                <label>
                  Assignment Date
                </label>


                <input
                  type="date"
                  value={
                    draft.assignmentDate
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "assignmentDate",
                        event.target.value
                      )
                  }
                />


                {draft.assignmentDate && (

                  <span className="user-assignment-field-note">

                    Selected:{" "}
                    {formatDate(
                      draft.assignmentDate
                    )}

                  </span>

                )}

              </div>

            </div>


            <div className="user-assignment-modal-actions">

              <button
                type="button"
                className="user-assignment-cancel-button"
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
                className="user-assignment-submit-button"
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