import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  createRbamRole,
  getRbamRoles,
  removeRbamRole,
  type RbamRole,
} from "../services/rbamService";

import "./RbamPage.css";


type RbamPageProps = {
  onBack: () => void;
};


type RbamForm = {
  roleName: string;
  privileges: string;
  jobFunctions: string;
  conflicts: string;
};


const emptyForm:
RbamForm = {
  roleName: "",
  privileges: "",
  jobFunctions: "",
  conflicts: "",
};


function splitValues(
  value: string
): string[] {

  return value
    .split(",")
    .map(
      item =>
        item.trim()
    )
    .filter(
      item =>
        item.length >
        0
    );
}


function displayValue(
  value:
    string |
    null |
    undefined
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


function RbamPage({
  onBack,
}: RbamPageProps) {

  const [
    roles,
    setRoles,
  ] =
    useState<RbamRole[]>(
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
    showAddForm,
    setShowAddForm,
  ] =
    useState(
      false
    );


  const [
    form,
    setForm,
  ] =
    useState<RbamForm>(
      emptyForm
    );


  async function loadRoles() {

    try {

      setLoading(
        true
      );


      setError(
        ""
      );


      const data =
        await getRbamRoles();


      setRoles(
        data
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to load RBAM data."
      );

    } finally {

      setLoading(
        false
      );
    }
  }


  useEffect(() => {

    loadRoles();

  }, []);


  function updateForm(
    field:
      keyof RbamForm,
    value: string
  ) {

    setForm(
      current => ({
        ...current,

        [field]:
          value,
      })
    );
  }


  function openModal() {

    setError(
      ""
    );


    setForm(
      emptyForm
    );


    setShowAddForm(
      true
    );
  }


  function closeModal() {

    setShowAddForm(
      false
    );


    setForm(
      emptyForm
    );


    setError(
      ""
    );
  }


  /* ======================================================
     ADD ROLE
     ====================================================== */

  async function handleSubmit(
    event:
      FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (
      !form.roleName.trim()
    ) {

      setError(
        "Role is required."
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


      await createRbamRole(
        {
          roleName:
            form
              .roleName
              .trim(),

          privilegeNames:
            splitValues(
              form.privileges
            ),

          jobFunctionNames:
            splitValues(
              form.jobFunctions
            ),

          conflictNames:
            splitValues(
              form.conflicts
            ),
        }
      );


      setShowAddForm(
        false
      );


      setForm(
        emptyForm
      );


      await loadRoles();


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to add the role."
      );

    } finally {

      setSaving(
        false
      );
    }
  }


  /* ======================================================
     REMOVE ROLE
     ====================================================== */

  async function handleRemove(
    role:
      RbamRole
  ) {

    const confirmed =
      window.confirm(
        `Remove role "${role.roleName}"?`
      );


    if (!confirmed) {

      return;
    }


    try {

      setRemovingId(
        role.roleId
      );


      setError(
        ""
      );


      await removeRbamRole(
        role.roleId
      );


      setRoles(
        current =>
          current.filter(
            item =>
              item.roleId !==
              role.roleId
          )
      );


    } catch (
      err
    ) {

      console.error(
        err
      );


      setError(
        "Unable to remove the role."
      );

    } finally {

      setRemovingId(
        null
      );
    }
  }


  return (
    <div className="rbam-page">

      <div className="rbam-container">

        <button
          className="rbam-back-button"
          type="button"
          onClick={
            onBack
          }
        >
          ← Back
        </button>


        <div className="rbam-header">

          <div>

            <p className="rbam-eyebrow">
              UARF
            </p>


            <h1>
              Role-Based Access Matrix (RBAM) – D365
            </h1>

          </div>


          <button
            className="rbam-add-button"
            type="button"
            onClick={
              openModal
            }
          >
            + Add Role
          </button>

        </div>


        {error &&
          !showAddForm && (

          <div className="rbam-error">

            {error}

          </div>

        )}


        {loading ? (

          <div className="rbam-message">

            Loading RBAM...

          </div>

        ) : (

          <div className="rbam-table-card">

            <div className="rbam-table-scroll">

              <table className="rbam-table">

                <thead>

                  <tr>

                    <th>
                      Role
                    </th>

                    <th>
                      Privileges
                    </th>

                    <th>
                      Target Job Functions
                    </th>

                    <th>
                      Conflicts With
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {roles.length ===
                  0 ? (

                    <tr>

                      <td
                        colSpan={
                          4
                        }
                        className="rbam-empty"
                      >
                        No roles found.
                      </td>

                    </tr>

                  ) : (

                    roles.map(
                      role => (

                        <tr
                          key={
                            role.roleId
                          }
                        >

                          <td>

                            <strong className="rbam-role-name">

                              {
                                role.roleName
                              }

                            </strong>

                          </td>


                          <td>

                            {displayValue(
                              role.privileges
                            )}

                          </td>


                          <td>

                            {displayValue(
                              role
                                .targetJobFunctions
                            )}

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
                                  "10px",
                              }}
                            >

                              <span>

                                {displayValue(
                                  role.conflictsWith
                                )}

                              </span>


                              <button
                                type="button"
                                disabled={
                                  removingId ===
                                  role.roleId
                                }
                                onClick={() =>
                                  handleRemove(
                                    role
                                  )
                                }
                                style={{
                                  height:
                                    "29px",

                                  padding:
                                    "0 10px",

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
                                    role.roleId
                                      ? "not-allowed"
                                      : "pointer",

                                  opacity:
                                    removingId ===
                                    role.roleId
                                      ? 0.55
                                      : 1,
                                }}
                              >

                                {removingId ===
                                role.roleId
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

          </div>

        )}

      </div>


      {showAddForm && (

        <div className="rbam-modal-overlay">

          <div className="rbam-modal">

            <div className="rbam-modal-header">

              <div>

                <h2>
                  Add Role
                </h2>


                <p>
                  Add a new D365 role.
                </p>

              </div>


              <button
                type="button"
                className="rbam-close-button"
                onClick={
                  closeModal
                }
              >
                ×
              </button>

            </div>


            <form
              className="rbam-form"
              onSubmit={
                handleSubmit
              }
            >

              {error && (

                <div className="rbam-error">

                  {error}

                </div>

              )}


              <div className="rbam-form-group">

                <label>
                  Role *
                </label>


                <input
                  type="text"
                  value={
                    form.roleName
                  }
                  onChange={
                    event =>
                      updateForm(
                        "roleName",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="rbam-form-group">

                <label>
                  Privileges
                </label>


                <textarea
                  value={
                    form.privileges
                  }
                  onChange={
                    event =>
                      updateForm(
                        "privileges",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="rbam-form-group">

                <label>
                  Target Job Functions
                </label>


                <textarea
                  value={
                    form.jobFunctions
                  }
                  onChange={
                    event =>
                      updateForm(
                        "jobFunctions",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="rbam-form-group">

                <label>
                  Conflicts With
                </label>


                <textarea
                  value={
                    form.conflicts
                  }
                  onChange={
                    event =>
                      updateForm(
                        "conflicts",
                        event.target.value
                      )
                  }
                />

              </div>


              <div className="rbam-form-actions">

                <button
                  type="button"
                  className="rbam-cancel-button"
                  onClick={
                    closeModal
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="rbam-save-button"
                  disabled={
                    saving
                  }
                >

                  {saving
                    ? "Saving..."
                    : "Add Role"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}


export default RbamPage;