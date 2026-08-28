import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  createSystemScope,
  getScopeEnvironments,
  getScopeSystems,
  getSystemScopes,
  removeSystemScope,
  type ScopeOption,
  type SystemScopeRow,
} from "../services/systemScopeService";

import "./SystemScopePage.css";


type SystemScopePageProps = {
  onBack: () => void;
};


function SystemScopePage({
  onBack,
}: SystemScopePageProps) {

  const [
    rows,
    setRows,
  ] =
    useState<SystemScopeRow[]>(
      []
    );


  const [
    systems,
    setSystems,
  ] =
    useState<ScopeOption[]>(
      []
    );


  const [
    environments,
    setEnvironments,
  ] =
    useState<ScopeOption[]>(
      []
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
    removingId,
    setRemovingId,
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
    systemId,
    setSystemId,
  ] =
    useState(
      ""
    );


  const [
    scope,
    setScope,
  ] =
    useState(
      ""
    );


  const [
    environmentId,
    setEnvironmentId,
  ] =
    useState(
      ""
    );


  /* ======================================================
     LOAD
     ====================================================== */

  async function loadData() {

    try {

      setLoading(
        true
      );


      setError(
        ""
      );


      const [
        scopeRows,
        systemOptions,
        environmentOptions,
      ] =
        await Promise.all(
          [
            getSystemScopes(),
            getScopeSystems(),
            getScopeEnvironments(),
          ]
        );


      setRows(
        scopeRows
      );


      setSystems(
        systemOptions
      );


      setEnvironments(
        environmentOptions
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to load System Scope."
      );

    } finally {

      setLoading(
        false
      );
    }
  }


  useEffect(
    () => {

      loadData();

    },
    []
  );


  /* ======================================================
     MODAL
     ====================================================== */

  function openModal() {

    setSystemId(
      ""
    );


    setScope(
      ""
    );


    setEnvironmentId(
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


    setError(
      ""
    );
  }


  /* ======================================================
     ADD
     ====================================================== */

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (
      !systemId
    ) {

      setError(
        "System is required."
      );

      return;
    }


    if (
      !scope.trim()
    ) {

      setError(
        "Scope is required."
      );

      return;
    }


    if (
      !environmentId
    ) {

      setError(
        "Environment is required."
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


      await createSystemScope(
        {
          systemId:
            Number(
              systemId
            ),

          scope:
            scope.trim(),

          environmentId:
            Number(
              environmentId
            ),
        }
      );


      setShowModal(
        false
      );


      await loadData();


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to add scope."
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
    row:
      SystemScopeRow
  ) {

    const confirmed =
      window.confirm(
        `Remove "${row.systemCode} / ${row.scope} / ${row.environment}"?`
      );


    if (
      !confirmed
    ) {

      return;
    }


    try {

      setRemovingId(
        row.systemScopeId
      );


      setError(
        ""
      );


      await removeSystemScope(
        row.systemScopeId
      );


      setRows(
        current =>
          current.filter(
            item =>
              item.systemScopeId !==
              row.systemScopeId
          )
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to remove System Scope."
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
    <div className="scope-page">

      <div className="scope-container">

        <button
          type="button"
          className="scope-back-button"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="scope-header">

          <div>

            <p className="scope-eyebrow">
              UARF
            </p>


            <h1>
              System Scope
            </h1>

          </div>


          <button
            type="button"
            className="scope-add-button"
            onClick={
              openModal
            }
          >
            + Add Scope
          </button>

        </div>


        {error &&
          !showModal && (

          <div className="scope-error">

            {error}

          </div>

        )}


        {loading ? (

          <div className="scope-message">

            Loading System Scope...

          </div>

        ) : (

          <div className="scope-table-card">

            <table className="scope-table">

              <thead>

                <tr>

                  <th>
                    System
                  </th>

                  <th>
                    Scope
                  </th>

                  <th>
                    Environment
                  </th>

                </tr>

              </thead>


              <tbody>

                {rows.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan={
                        3
                      }
                      className="scope-empty"
                    >
                      No scopes found.
                    </td>

                  </tr>

                ) : (

                  rows.map(
                    row => (

                      <tr
                        key={
                          row.systemScopeId
                        }
                      >

                        <td>

                          <strong>

                            {
                              row.systemCode
                            }

                          </strong>

                        </td>


                        <td>

                          {
                            row.scope
                          }

                        </td>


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

                              {
                                row.environment
                              }

                            </span>


                            <button
                              type="button"
                              disabled={
                                removingId ===
                                row.systemScopeId
                              }
                              onClick={() =>
                                handleRemove(
                                  row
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
                                  removingId ===
                                  row.systemScopeId
                                    ? "not-allowed"
                                    : "pointer",

                                opacity:
                                  removingId ===
                                  row.systemScopeId
                                    ? 0.55
                                    : 1,
                              }}
                            >

                              {removingId ===
                              row.systemScopeId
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

          </div>

        )}

      </div>


      {/* ===================================================
          ADD MODAL
          =================================================== */}

      {showModal && (

        <div className="scope-modal-overlay">

          <div className="scope-modal">

            <div className="scope-modal-header">

              <div>

                <h2>
                  Add Scope
                </h2>


                <p>
                  Add a system, scope and environment.
                </p>

              </div>


              <button
                type="button"
                className="scope-close-button"
                onClick={
                  closeModal
                }
              >
                ×
              </button>

            </div>


            <form
              className="scope-form"
              onSubmit={
                handleSubmit
              }
            >

              {error && (

                <div className="scope-error">

                  {error}

                </div>

              )}


              <div className="scope-form-group">

                <label>
                  System *
                </label>


                <select
                  value={
                    systemId
                  }
                  onChange={
                    event =>
                      setSystemId(
                        event.target.value
                      )
                  }
                >

                  <option value="">
                    Select system
                  </option>


                  {systems.map(
                    system => (

                      <option
                        key={
                          system.id
                        }
                        value={
                          system.id
                        }
                      >
                        {
                          system.code
                        }
                      </option>

                    )
                  )}

                </select>

              </div>


              <div className="scope-form-group">

                <label>
                  Scope *
                </label>


                <input
                  type="text"
                  value={
                    scope
                  }
                  onChange={
                    event =>
                      setScope(
                        event.target.value
                      )
                  }
                  placeholder="Example: B01"
                />

              </div>


              <div className="scope-form-group">

                <label>
                  Environment *
                </label>


                <select
                  value={
                    environmentId
                  }
                  onChange={
                    event =>
                      setEnvironmentId(
                        event.target.value
                      )
                  }
                >

                  <option value="">
                    Select environment
                  </option>


                  {environments.map(
                    environment => (

                      <option
                        key={
                          environment.id
                        }
                        value={
                          environment.id
                        }
                      >
                        {
                          environment.name
                        }
                      </option>

                    )
                  )}

                </select>

              </div>


              <div className="scope-form-actions">

                <button
                  type="button"
                  className="scope-cancel-button"
                  onClick={
                    closeModal
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="scope-save-button"
                  disabled={
                    saving
                  }
                >

                  {saving
                    ? "Saving..."
                    : "Add Scope"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


export default SystemScopePage;