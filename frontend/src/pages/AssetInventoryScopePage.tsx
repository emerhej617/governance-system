import {
  useEffect,
  useState,
} from "react";

import {
  createAssetInventoryScopeRecord,
  deleteAssetInventoryScopeRecord,
  getAssetInventoryScopeRecords,
  type AssetInventoryScopeRecord,
} from "../services/assetInventoryScopeService";

import "./AssetInventoryScopePage.css";


type AssetInventoryScopePageProps = {
  onBack: () => void;
};


type InventoryScopeDraft = {
  category: string;

  examples: string;

  owner: string;

  reviewFrequency: string;
};


function createEmptyDraft():
InventoryScopeDraft {

  return {
    category: "",

    examples: "",

    owner: "",

    reviewFrequency: "",
  };
}


/* =========================================================
   PAGE
   ========================================================= */

export default function AssetInventoryScopePage({
  onBack,
}: AssetInventoryScopePageProps) {

  const [
    records,
    setRecords,
  ] = useState<
    AssetInventoryScopeRecord[]
  >([]);


  const [
    draft,
    setDraft,
  ] = useState<
    InventoryScopeDraft | null
  >(null);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    saving,
    setSaving,
  ] = useState(false);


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
     LOAD FROM POSTGRESQL
     ====================================================== */

  useEffect(() => {

    async function loadRecords() {

      try {

        setLoading(
          true
        );


        setError("");


        const data =
          await getAssetInventoryScopeRecords();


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
          "Unable to load Inventory Scope."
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


    setError("");

    setSuccessMessage("");
  }


  /* ======================================================
     CLOSE
     ====================================================== */

  function closeModal() {

    if (saving) {

      return;
    }


    setDraft(
      null
    );


    setError("");
  }


  /* ======================================================
     UPDATE FIELD
     ====================================================== */

  function updateDraft(
    field:
      | "category"
      | "examples"
      | "owner"
      | "reviewFrequency",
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


    setError("");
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
      !draft.category.trim()
    ) {

      return (
        "Category is required."
      );
    }


    if (
      !draft.examples.trim()
    ) {

      return (
        "Examples is required."
      );
    }


    if (
      !draft.owner.trim()
    ) {

      return (
        "Owner is required."
      );
    }


    if (
      !draft.reviewFrequency.trim()
    ) {

      return (
        "Review Frequency is required."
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


      setError("");

      setSuccessMessage("");


      const saved =
        await createAssetInventoryScopeRecord(
          {
            category:
              draft.category.trim(),

            examples:
              draft.examples.trim(),

            owner:
              draft.owner.trim(),

            reviewFrequency:
              draft.reviewFrequency.trim(),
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
        "Inventory Scope record saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save Inventory Scope record."
      );

    } finally {

      setSaving(
        false
      );
    }
  }


  /* ======================================================
     REMOVE PERMANENTLY
     ====================================================== */

  async function handleRemove(
    record:
      AssetInventoryScopeRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove "${record.category}" from Inventory Scope?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setDeletingId(
        record.assetInventoryScopeId
      );


      setError("");

      setSuccessMessage("");


      await deleteAssetInventoryScopeRecord(
        record.assetInventoryScopeId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item.assetInventoryScopeId !==
              record.assetInventoryScopeId
          )
      );


      setSuccessMessage(
        "Inventory Scope record removed."
      );


    } catch (
      deleteError
    ) {

      console.error(
        deleteError
      );


      setError(
        "Unable to remove Inventory Scope record."
      );

    } finally {

      setDeletingId(
        null
      );
    }
  }


  /* ======================================================
     UI
     ====================================================== */

  return (
    <div className="inventory-scope-page">

      <div className="inventory-scope-container">

        {/* BACK */}

        <button
          type="button"
          className="inventory-scope-back"
          onClick={onBack}
        >
          ← Back
        </button>


        {/* HEADER */}

        <div className="inventory-scope-header">

          <div>

            <p className="inventory-scope-eyebrow">
              IT/MIS ASSET MANAGEMENT SYSTEM
            </p>


            <h1>
              Inventory Scope
            </h1>

          </div>


          <button
            type="button"
            className="inventory-scope-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {/* MESSAGES */}

        {error && !draft && (

          <div className="inventory-scope-error">

            {error}

          </div>

        )}


        {successMessage && (

          <div className="inventory-scope-success">

            {successMessage}

          </div>

        )}


        {/* =================================================
            TABLE
            ================================================= */}

        <div className="inventory-scope-table-card">

          {loading ? (

            <div className="inventory-scope-loading">

              Loading records...

            </div>

          ) : (

            <table className="inventory-scope-table">

              <thead>

                <tr>

                  <th>
                    Category
                  </th>

                  <th>
                    Examples
                  </th>

                  <th>
                    Owner
                  </th>

                  <th>
                    Review Frequency
                  </th>

                </tr>

              </thead>


              <tbody>

                {records.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        4
                      }
                      className="inventory-scope-empty"
                    >
                      No Inventory Scope records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record.assetInventoryScopeId
                        }
                      >

                        <td>

                          {record.category}

                        </td>


                        <td>

                          {record.examples}

                        </td>


                        <td>

                          {record.owner}

                        </td>


                        <td>

                          <div className="inventory-scope-review-cell">

                            <span>

                              {
                                record.reviewFrequency
                              }

                            </span>


                            <button
                              type="button"
                              className="inventory-scope-remove-button"
                              disabled={
                                deletingId ===
                                record.assetInventoryScopeId
                              }
                              onClick={() =>
                                handleRemove(
                                  record
                                )
                              }
                            >

                              {deletingId ===
                              record.assetInventoryScopeId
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
          ADD RECORD POPUP
          =================================================== */}

      {draft && (

        <div className="inventory-scope-modal-overlay">

          <div className="inventory-scope-modal">

            <div className="inventory-scope-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="inventory-scope-modal-close"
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

              <div className="inventory-scope-error">

                {error}

              </div>

            )}


            <div className="inventory-scope-form">

              {/* CATEGORY */}

              <div className="inventory-scope-field">

                <label>
                  Category
                </label>


                <input
                  type="text"
                  value={
                    draft.category
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "category",
                        event.target.value
                      )
                  }
                  placeholder="Enter category"
                />

              </div>


              {/* EXAMPLES */}

              <div className="inventory-scope-field">

                <label>
                  Examples
                </label>


                <textarea
                  value={
                    draft.examples
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "examples",
                        event.target.value
                      )
                  }
                  placeholder="Enter examples"
                />

              </div>


              {/* OWNER */}

              <div className="inventory-scope-field">

                <label>
                  Owner
                </label>


                <input
                  type="text"
                  value={
                    draft.owner
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "owner",
                        event.target.value
                      )
                  }
                  placeholder="Enter owner"
                />

              </div>


              {/* REVIEW FREQUENCY */}

              <div className="inventory-scope-field">

                <label>
                  Review Frequency
                </label>


                <input
                  type="text"
                  value={
                    draft.reviewFrequency
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "reviewFrequency",
                        event.target.value
                      )
                  }
                  placeholder="Enter review frequency"
                />

              </div>

            </div>


            <div className="inventory-scope-modal-actions">

              <button
                type="button"
                className="inventory-scope-cancel-button"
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
                className="inventory-scope-submit-button"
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