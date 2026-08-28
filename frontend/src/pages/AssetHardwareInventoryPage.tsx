import {
  useEffect,
  useState,
} from "react";

import {
  createAssetHardwareInventoryRecord,
  deleteAssetHardwareInventoryRecord,
  getAssetHardwareInventoryRecords,
  type AssetHardwareInventoryRecord,
} from "../services/assetHardwareInventoryService";

import "./AssetHardwareInventoryPage.css";


type Props = {
  onBack: () => void;
};


type Draft = {
  equipmentId: string;

  assetsId: string;

  type: string;

  manufacturer: string;

  modelName: string;

  serialNumber: string;

  vendor: string;

  purchaseDate: string;
};


function createEmptyDraft():
Draft {

  return {
    equipmentId: "",

    assetsId: "",

    type: "",

    manufacturer: "",

    modelName: "",

    serialNumber: "",

    vendor: "",

    purchaseDate: "",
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

export default function
AssetHardwareInventoryPage({
  onBack,
}: Props) {

  const [
    records,
    setRecords,
  ] = useState<
    AssetHardwareInventoryRecord[]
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
          await getAssetHardwareInventoryRecords();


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
          "Unable to load Hardware Inventory records."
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
      !draft.equipmentId.trim()
    ) {

      return (
        "Equipment Id is required."
      );
    }


    if (
      !draft.assetsId.trim()
    ) {

      return (
        "Assets Id is required."
      );
    }


    if (
      !draft.type.trim()
    ) {

      return (
        "Type is required."
      );
    }


    if (
      !draft.manufacturer.trim()
    ) {

      return (
        "Manufacturer is required."
      );
    }


    if (
      !draft.modelName.trim()
    ) {

      return (
        "Model name is required."
      );
    }


    if (
      !draft.serialNumber.trim()
    ) {

      return (
        "Serial Number is required."
      );
    }


    if (
      !draft.vendor.trim()
    ) {

      return (
        "Vendor is required."
      );
    }


    if (
      !draft.purchaseDate
    ) {

      return (
        "Purchase date is required."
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
        await createAssetHardwareInventoryRecord(
          {
            equipmentId:
              draft
                .equipmentId
                .trim(),

            assetsId:
              draft
                .assetsId
                .trim(),

            type:
              draft
                .type
                .trim(),

            manufacturer:
              draft
                .manufacturer
                .trim(),

            modelName:
              draft
                .modelName
                .trim(),

            serialNumber:
              draft
                .serialNumber
                .trim(),

            vendor:
              draft
                .vendor
                .trim(),

            purchaseDate:
              draft.purchaseDate,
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
        "Hardware Inventory record saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save Hardware Inventory record."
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
      AssetHardwareInventoryRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove hardware "${record.equipmentId}"?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setDeletingId(
        record.hardwareInventoryId
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      await deleteAssetHardwareInventoryRecord(
        record.hardwareInventoryId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item.hardwareInventoryId !==
              record.hardwareInventoryId
          )
      );


      setSuccessMessage(
        "Hardware Inventory record removed."
      );


    } catch (
      deleteError
    ) {

      console.error(
        deleteError
      );


      setError(
        "Unable to remove Hardware Inventory record."
      );

    } finally {

      setDeletingId(
        null
      );
    }
  }


  return (
    <div className="hardware-inventory-page">

      <div className="hardware-inventory-container">

        <button
          type="button"
          className="hardware-inventory-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="hardware-inventory-header">

          <div>

            <p className="hardware-inventory-eyebrow">
              IT/MIS ASSET MANAGEMENT SYSTEM
            </p>


            <h1>
              Hardware Inventory List
            </h1>

          </div>


          <button
            type="button"
            className="hardware-inventory-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="hardware-inventory-error">

            {error}

          </div>

        )}


        {successMessage && (

          <div className="hardware-inventory-success">

            {successMessage}

          </div>

        )}


        <div className="hardware-inventory-table-card">

          {loading ? (

            <div className="hardware-inventory-loading">

              Loading records...

            </div>

          ) : (

            <table className="hardware-inventory-table">

              <thead>

                <tr>

                  <th>
                    Equipment Id
                  </th>

                  <th>
                    Assets Id
                  </th>

                  <th>
                    Type
                  </th>

                  <th>
                    Manufacturer
                  </th>

                  <th>
                    Model name
                  </th>

                  <th>
                    Serial Number
                  </th>

                  <th>
                    Vendor
                  </th>

                  <th>
                    Purchase date
                  </th>

                </tr>

              </thead>


              <tbody>

                {records.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        8
                      }
                      className="hardware-inventory-empty"
                    >
                      No Hardware Inventory records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record.hardwareInventoryId
                        }
                      >

                        <td>
                          {
                            record.equipmentId
                          }
                        </td>


                        <td>
                          {
                            record.assetsId
                          }
                        </td>


                        <td>
                          {
                            record.type
                          }
                        </td>


                        <td>
                          {
                            record.manufacturer
                          }
                        </td>


                        <td>
                          {
                            record.modelName
                          }
                        </td>


                        <td>
                          {
                            record.serialNumber
                          }
                        </td>


                        <td>
                          {
                            record.vendor
                          }
                        </td>


                        <td>

                          <div className="hardware-inventory-date-cell">

                            <span>

                              {
                                formatDate(
                                  record.purchaseDate
                                )
                              }

                            </span>


                            <button
                              type="button"
                              className="hardware-inventory-remove-button"
                              disabled={
                                deletingId ===
                                record.hardwareInventoryId
                              }
                              onClick={() =>
                                handleRemove(
                                  record
                                )
                              }
                            >

                              {deletingId ===
                              record.hardwareInventoryId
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

        <div className="hardware-inventory-modal-overlay">

          <div className="hardware-inventory-modal">

            <div className="hardware-inventory-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="hardware-inventory-modal-close"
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

              <div className="hardware-inventory-error">

                {error}

              </div>

            )}


            <div className="hardware-inventory-form">

              <div className="hardware-inventory-field">

                <label>
                  Equipment Id
                </label>


                <input
                  type="text"
                  value={
                    draft.equipmentId
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "equipmentId",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Assets Id
                </label>


                <input
                  type="text"
                  value={
                    draft.assetsId
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "assetsId",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Type
                </label>


                <input
                  type="text"
                  value={
                    draft.type
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "type",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Manufacturer
                </label>


                <input
                  type="text"
                  value={
                    draft.manufacturer
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "manufacturer",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Model name
                </label>


                <input
                  type="text"
                  value={
                    draft.modelName
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "modelName",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Serial Number
                </label>


                <input
                  type="text"
                  value={
                    draft.serialNumber
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "serialNumber",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Vendor
                </label>


                <input
                  type="text"
                  value={
                    draft.vendor
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "vendor",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="hardware-inventory-field">

                <label>
                  Purchase date
                </label>


                <input
                  type="date"
                  value={
                    draft.purchaseDate
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "purchaseDate",
                        event.target.value
                      )
                  }
                />


                {draft.purchaseDate && (

                  <span className="hardware-inventory-selected-date">

                    Selected:{" "}
                    {formatDate(
                      draft.purchaseDate
                    )}

                  </span>

                )}

              </div>

            </div>


            <div className="hardware-inventory-modal-actions">

              <button
                type="button"
                className="hardware-inventory-cancel-button"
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
                className="hardware-inventory-submit-button"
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