import {
  useEffect,
  useState,
} from "react";

import {
  createAssetEquipmentManagementRecord,
  deleteAssetEquipmentManagementRecord,
  getAssetEquipmentManagementRecords,
  type AssetEquipmentManagementRecord,
} from "../services/assetEquipmentManagementService";

import "./AssetEquipmentManagementPage.css";


type Props = {
  onBack: () => void;
};


type Draft = {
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
    discrepanciesDamagesNonConformingGoods:
      "",

    procurementSupplierNotification:
      "",

    resolutionPriorToAcceptance:
      "",

    assetTag:
      "",

    amsRegistration:
      "",

    secureStorageLocation:
      "",
  };
}


export default function AssetEquipmentManagementPage({
  onBack,
}: Props) {

  const [
    records,
    setRecords,
  ] = useState<
    AssetEquipmentManagementRecord[]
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
     LOAD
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
          await getAssetEquipmentManagementRecords();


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
          "Unable to load Equipment Management records."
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
     ADD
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
        .discrepanciesDamagesNonConformingGoods
        .trim()
    ) {

      return (
        "Discrepancies / Damages / Non-Conforming Goods is required."
      );
    }


    if (
      !draft
        .procurementSupplierNotification
        .trim()
    ) {

      return (
        "Procurement & Supplier Notification is required."
      );
    }


    if (
      !draft
        .resolutionPriorToAcceptance
        .trim()
    ) {

      return (
        "Resolution Prior to Acceptance is required."
      );
    }


    if (
      !draft
        .assetTag
        .trim()
    ) {

      return (
        "Asset Tag is required."
      );
    }


    if (
      !draft
        .amsRegistration
        .trim()
    ) {

      return (
        "AMS Registration is required."
      );
    }


    if (
      !draft
        .secureStorageLocation
        .trim()
    ) {

      return (
        "Secure Storage Location is required."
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
        await createAssetEquipmentManagementRecord(
          {
            discrepanciesDamagesNonConformingGoods:
              draft
                .discrepanciesDamagesNonConformingGoods
                .trim(),

            procurementSupplierNotification:
              draft
                .procurementSupplierNotification
                .trim(),

            resolutionPriorToAcceptance:
              draft
                .resolutionPriorToAcceptance
                .trim(),

            assetTag:
              draft
                .assetTag
                .trim(),

            amsRegistration:
              draft
                .amsRegistration
                .trim(),

            secureStorageLocation:
              draft
                .secureStorageLocation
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
        "Equipment Management record saved successfully."
      );


    } catch (
      saveError
    ) {

      console.error(
        saveError
      );


      setError(
        "Unable to save Equipment Management record."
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
      AssetEquipmentManagementRecord
  ) {

    const confirmed =
      window.confirm(
        `Remove asset "${record.assetTag}"?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setDeletingId(
        record.assetEquipmentManagementId
      );


      setError(
        ""
      );


      setSuccessMessage(
        ""
      );


      await deleteAssetEquipmentManagementRecord(
        record.assetEquipmentManagementId
      );


      setRecords(
        current =>
          current.filter(
            item =>
              item.assetEquipmentManagementId !==
              record.assetEquipmentManagementId
          )
      );


      setSuccessMessage(
        "Equipment Management record removed."
      );


    } catch (
      deleteError
    ) {

      console.error(
        deleteError
      );


      setError(
        "Unable to remove Equipment Management record."
      );

    } finally {

      setDeletingId(
        null
      );
    }
  }


  return (
    <div className="equipment-page">

      <div className="equipment-container">

        <button
          type="button"
          className="equipment-back"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="equipment-header">

          <div>

            <p className="equipment-eyebrow">
              IT/MIS ASSET MANAGEMENT SYSTEM
            </p>


            <h1>
              IT/MIS Equipment Management
            </h1>

          </div>


          <button
            type="button"
            className="equipment-add-button"
            onClick={
              openAddRecord
            }
          >
            + Add Record
          </button>

        </div>


        {error &&
          !draft && (

          <div className="equipment-error">
            {error}
          </div>

        )}


        {successMessage && (

          <div className="equipment-success">
            {successMessage}
          </div>

        )}


        <div className="equipment-table-card">

          {loading ? (

            <div className="equipment-loading">
              Loading records...
            </div>

          ) : (

            <table className="equipment-table">

              <thead>

                <tr>

                  <th>
                    Discrepancies / Damages / Non-Conforming Goods
                  </th>

                  <th>
                    Procurement &amp; Supplier Notification
                  </th>

                  <th>
                    Resolution Prior to Acceptance
                  </th>

                  <th>
                    Asset Tag
                  </th>

                  <th>
                    AMS Registration
                  </th>

                  <th>
                    Secure Storage Location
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
                      className="equipment-empty"
                    >
                      No Equipment Management records.
                    </td>

                  </tr>

                ) : (

                  records.map(
                    record => (

                      <tr
                        key={
                          record.assetEquipmentManagementId
                        }
                      >

                        <td>
                          {
                            record.discrepanciesDamagesNonConformingGoods
                          }
                        </td>


                        <td>
                          {
                            record.procurementSupplierNotification
                          }
                        </td>


                        <td>
                          {
                            record.resolutionPriorToAcceptance
                          }
                        </td>


                        <td>
                          {
                            record.assetTag
                          }
                        </td>


                        <td>
                          {
                            record.amsRegistration
                          }
                        </td>


                        <td>

                          <div className="equipment-last-cell">

                            <span>
                              {
                                record.secureStorageLocation
                              }
                            </span>


                            <button
                              type="button"
                              className="equipment-remove-button"
                              disabled={
                                deletingId ===
                                record.assetEquipmentManagementId
                              }
                              onClick={() =>
                                handleRemove(
                                  record
                                )
                              }
                            >

                              {deletingId ===
                              record.assetEquipmentManagementId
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

        <div className="equipment-modal-overlay">

          <div className="equipment-modal">

            <div className="equipment-modal-header">

              <h2>
                Add Record
              </h2>


              <button
                type="button"
                className="equipment-modal-close"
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

              <div className="equipment-error">
                {error}
              </div>

            )}


            <div className="equipment-form">

              <div className="equipment-field">

                <label>
                  Discrepancies / Damages / Non-Conforming Goods
                </label>

                <textarea
                  value={
                    draft.discrepanciesDamagesNonConformingGoods
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "discrepanciesDamagesNonConformingGoods",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="equipment-field">

                <label>
                  Procurement &amp; Supplier Notification
                </label>

                <textarea
                  value={
                    draft.procurementSupplierNotification
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "procurementSupplierNotification",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="equipment-field">

                <label>
                  Resolution Prior to Acceptance
                </label>

                <textarea
                  value={
                    draft.resolutionPriorToAcceptance
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "resolutionPriorToAcceptance",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="equipment-field">

                <label>
                  Asset Tag
                </label>

                <input
                  type="text"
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
                />

              </div>


              <div className="equipment-field">

                <label>
                  AMS Registration
                </label>

                <textarea
                  value={
                    draft.amsRegistration
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "amsRegistration",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="equipment-field">

                <label>
                  Secure Storage Location
                </label>

                <textarea
                  value={
                    draft.secureStorageLocation
                  }
                  onChange={
                    event =>
                      updateDraft(
                        "secureStorageLocation",
                        event.target.value
                      )
                  }
                />

              </div>

            </div>


            <div className="equipment-modal-actions">

              <button
                type="button"
                className="equipment-cancel-button"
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
                className="equipment-submit-button"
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