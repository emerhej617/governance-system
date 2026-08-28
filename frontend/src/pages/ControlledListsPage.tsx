import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  addControlledValue,
  getControlledLists,
  removeControlledValue,
  type ControlledLists,
  type ControlledListType,
} from "../services/controlledListsService";

import "./ControlledListsPage.css";


type ControlledListsPageProps = {
  onBack: () => void;
};


const emptyLists: ControlledLists = {
  requestTypes: [],
  passwordPolicies: [],
  userTypes: [],
  accessTypes: [],
};


function ControlledListsPage({
  onBack,
}: ControlledListsPageProps) {

  const [
    lists,
    setLists,
  ] =
    useState<ControlledLists>(
      emptyLists
    );


  const [
    loading,
    setLoading,
  ] =
    useState(
      true
    );


  const [
    saving,
    setSaving,
  ] =
    useState(
      false
    );


  const [
    removingRow,
    setRemovingRow,
  ] =
    useState<
      number | null
    >(
      null
    );


  const [
    error,
    setError,
  ] =
    useState(
      ""
    );


  const [
    showModal,
    setShowModal,
  ] =
    useState(
      false
    );


  const [
    listType,
    setListType,
  ] =
    useState<ControlledListType>(
      "REQUEST_TYPE"
    );


  const [
    value,
    setValue,
  ] =
    useState(
      ""
    );


  /* ======================================================
     LOAD DATA
     ====================================================== */

  async function loadData() {

    try {

      setLoading(
        true
      );


      setError(
        ""
      );


      const data =
        await getControlledLists();


      setLists(
        data
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to load Controlled Lists."
      );

    } finally {

      setLoading(
        false
      );
    }
  }


  useEffect(() => {

    loadData();

  }, []);


  /* ======================================================
     ROW COUNT
     ====================================================== */

  const rowCount =
    useMemo(
      () => {

        return Math.max(
          lists.requestTypes.length,
          lists.passwordPolicies.length,
          lists.userTypes.length,
          lists.accessTypes.length
        );
      },
      [
        lists,
      ]
    );


  /* ======================================================
     MODAL
     ====================================================== */

  function openModal() {

    setListType(
      "REQUEST_TYPE"
    );


    setValue(
      ""
    );


    setError(
      ""
    );


    setShowModal(
      true
    );
  }


  function closeModal() {

    setShowModal(
      false
    );


    setValue(
      ""
    );


    setError(
      ""
    );
  }


  /* ======================================================
     ADD VALUE
     ====================================================== */

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (
      !value.trim()
    ) {

      setError(
        "Value is required."
      );


      return;
    }


    try {

      setSaving(
        true
      );


      setError(
        ""
      );


      const updatedLists =
        await addControlledValue(
          listType,
          value.trim()
        );


      setLists(
        updatedLists
      );


      setShowModal(
        false
      );


      setValue(
        ""
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to add the value."
      );

    } finally {

      setSaving(
        false
      );
    }
  }


  /* ======================================================
     REMOVE COMPLETE VISUAL ROW
     ====================================================== */

  async function handleRemoveRow(
    index: number
  ) {

    const requestType =
      lists.requestTypes[
        index
      ];


    const passwordPolicy =
      lists.passwordPolicies[
        index
      ];


    const userType =
      lists.userTypes[
        index
      ];


    const accessType =
      lists.accessTypes[
        index
      ];


    const values =
      [
        requestType?.name,
        passwordPolicy?.name,
        userType?.name,
        accessType?.name,
      ]
        .filter(
          Boolean
        )
        .join(
          ", "
        );


    const confirmed =
      window.confirm(
        `Remove this row${values ? `: ${values}` : ""}?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setRemovingRow(
        index
      );


      setError(
        ""
      );


      /*
       * Each column is stored in its own controlled-list table.
       * We remove every value currently displayed on this row.
       */

      if (requestType) {

        await removeControlledValue(
          "REQUEST_TYPE",
          requestType.id
        );
      }


      if (passwordPolicy) {

        await removeControlledValue(
          "PASSWORD_POLICY",
          passwordPolicy.id
        );
      }


      if (userType) {

        await removeControlledValue(
          "USER_TYPE",
          userType.id
        );
      }


      if (accessType) {

        await removeControlledValue(
          "ACCESS_TYPE",
          accessType.id
        );
      }


      /*
       * Reload after all values belonging
       * to the row have been removed.
       */

      const updatedLists =
        await getControlledLists();


      setLists(
        updatedLists
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to remove this row."
      );

    } finally {

      setRemovingRow(
        null
      );
    }
  }


  /* ======================================================
     PAGE
     ====================================================== */

  return (
    <div className="controlled-page">

      <div className="controlled-container">

        <button
          type="button"
          className="controlled-back-button"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="controlled-header">

          <div>

            <p className="controlled-eyebrow">
              UARF
            </p>


            <h1>
              Controlled Lists
            </h1>

          </div>


          <button
            type="button"
            className="controlled-add-button"
            onClick={
              openModal
            }
          >
            + Add Value
          </button>

        </div>


        {error &&
          !showModal && (

          <div className="controlled-error">

            {error}

          </div>

        )}


        {loading ? (

          <div className="controlled-message">

            Loading Controlled Lists...

          </div>

        ) : (

          <div className="controlled-table-card">

            <div className="controlled-table-scroll">

              <table className="controlled-table">

                <thead>

                  <tr>

                    <th>
                      Request Type
                    </th>

                    <th>
                      Password Policy
                    </th>

                    <th>
                      User Type
                    </th>

                    <th>
                      Access Type
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {rowCount ===
                  0 ? (

                    <tr>

                      <td
                        colSpan={
                          4
                        }
                        className="controlled-empty"
                      >
                        No controlled values found.
                      </td>

                    </tr>

                  ) : (

                    Array.from(
                      {
                        length:
                          rowCount,
                      }
                    ).map(
                      (
                        _,
                        index
                      ) => {

                        const requestType =
                          lists.requestTypes[
                            index
                          ];


                        const passwordPolicy =
                          lists.passwordPolicies[
                            index
                          ];


                        const userType =
                          lists.userTypes[
                            index
                          ];


                        const accessType =
                          lists.accessTypes[
                            index
                          ];


                        return (

                          <tr
                            key={
                              index
                            }
                          >

                            {/* REQUEST TYPE */}

                            <td>

                              {requestType
                                ?.name ??
                                "—"}

                            </td>


                            {/* PASSWORD POLICY */}

                            <td>

                              {passwordPolicy
                                ?.name ??
                                "—"}

                            </td>


                            {/* USER TYPE */}

                            <td>

                              {userType
                                ?.name ??
                                "—"}

                            </td>


                            {/* ACCESS TYPE + ONE REMOVE */}

                            <td>

                              <div
                                style={{
                                  display:
                                    "flex",

                                  flexDirection:
                                    "column",

                                  alignItems:
                                    "flex-start",

                                  gap:
                                    "9px",
                                }}
                              >

                                <span>

                                  {accessType
                                    ?.name ??
                                    "—"}

                                </span>


                                <button
                                  type="button"
                                  disabled={
                                    removingRow ===
                                    index
                                  }
                                  onClick={() =>
                                    handleRemoveRow(
                                      index
                                    )
                                  }
                                  style={{
                                    height:
                                      "27px",

                                    padding:
                                      "0 9px",

                                    border:
                                      "1px solid #dfb9bc",

                                    borderRadius:
                                      "6px",

                                    background:
                                      "#fff6f6",

                                    color:
                                      "#a33137",

                                    fontSize:
                                      "10px",

                                    fontWeight:
                                      700,

                                    cursor:
                                      removingRow ===
                                      index
                                        ? "not-allowed"
                                        : "pointer",

                                    opacity:
                                      removingRow ===
                                      index
                                        ? 0.55
                                        : 1,
                                  }}
                                >

                                  {removingRow ===
                                  index
                                    ? "Removing..."
                                    : "Remove"}

                                </button>

                              </div>

                            </td>

                          </tr>

                        );
                      }
                    )

                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </div>


      {/* ===================================================
          ADD MODAL
          =================================================== */}

      {showModal && (

        <div className="controlled-modal-overlay">

          <div className="controlled-modal">

            <div className="controlled-modal-header">

              <div>

                <h2>
                  Add Controlled Value
                </h2>


                <p>
                  Add a new value to one of the UARF controlled lists.
                </p>

              </div>


              <button
                type="button"
                className="controlled-close-button"
                onClick={
                  closeModal
                }
              >
                ×
              </button>

            </div>


            <form
              className="controlled-form"
              onSubmit={
                handleSubmit
              }
            >

              {error && (

                <div className="controlled-error">

                  {error}

                </div>

              )}


              <div className="controlled-form-group">

                <label>
                  Controlled List *
                </label>


                <select
                  value={
                    listType
                  }
                  onChange={
                    event =>
                      setListType(
                        event
                          .target
                          .value as ControlledListType
                      )
                  }
                >

                  <option value="REQUEST_TYPE">
                    Request Type
                  </option>

                  <option value="PASSWORD_POLICY">
                    Password Policy
                  </option>

                  <option value="USER_TYPE">
                    User Type
                  </option>

                  <option value="ACCESS_TYPE">
                    Access Type
                  </option>

                </select>

              </div>


              <div className="controlled-form-group">

                <label>
                  Value *
                </label>


                <input
                  type="text"
                  value={
                    value
                  }
                  onChange={
                    event =>
                      setValue(
                        event.target.value
                      )
                  }
                  placeholder="Enter value"
                  autoFocus
                />

              </div>


              <div className="controlled-form-actions">

                <button
                  type="button"
                  className="controlled-cancel-button"
                  onClick={
                    closeModal
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="controlled-save-button"
                  disabled={
                    saving
                  }
                >

                  {saving
                    ? "Saving..."
                    : "Add Value"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


export default ControlledListsPage;