import {
  useEffect,
  useState,
} from "react";

import {
  getUarfEnvironments,
  getUarfRoles,
  getUarfScopes,
  getUarfSystems,
  type UarfEnvironment,
  type UarfRole,
  type UarfScope,
  type UarfSystem,
} from "../services/uarfReferenceService";

import {
  getControlledLists,
  type ControlledLists,
} from "../services/controlledListsService";

import {
  lookupDirectoryUser,
  type DirectoryUser,
} from "../services/userDirectoryService";

import "./LiveUarfRecord.css";


type LiveUarfRecordProps = {
  onBack: () => void;
};


const emptyControlledLists: ControlledLists = {
  requestTypes: [],
  passwordPolicies: [],
  userTypes: [],
  accessTypes: [],
};


function getToday(): string {
  const today =
    new Date();

  const year =
    today.getFullYear();

  const month =
    String(
      today.getMonth() + 1
    ).padStart(
      2,
      "0"
    );

  const day =
    String(
      today.getDate()
    ).padStart(
      2,
      "0"
    );

  return `${year}-${month}-${day}`;
}


function LiveUarfRecord({
  onBack,
}: LiveUarfRecordProps) {

  /* ======================================================
     REFERENCE DATA
     ====================================================== */

  const [
    systems,
    setSystems,
  ] = useState<UarfSystem[]>([]);


  const [
    roles,
    setRoles,
  ] = useState<UarfRole[]>([]);


  const [
    scopes,
    setScopes,
  ] = useState<UarfScope[]>([]);


  const [
    environments,
    setEnvironments,
  ] = useState<UarfEnvironment[]>([]);


  const [
    controlledLists,
    setControlledLists,
  ] = useState<ControlledLists>(
    emptyControlledLists
  );


  /* ======================================================
     FORM VALUES
     ====================================================== */

  const [
    systemId,
    setSystemId,
  ] = useState("");


  const [
    roleId,
    setRoleId,
  ] = useState("");


  const [
    scopeCode,
    setScopeCode,
  ] = useState("");


  const [
    environmentId,
    setEnvironmentId,
  ] = useState("");


  const [
    requestTypeId,
    setRequestTypeId,
  ] = useState("");


  const [
    systemUsername,
    setSystemUsername,
  ] = useState("");


  const [
    directoryUser,
    setDirectoryUser,
  ] = useState<
    DirectoryUser | null
  >(null);


  const [
    userTypeId,
    setUserTypeId,
  ] = useState("");


  const [
    accessTypeId,
    setAccessTypeId,
  ] = useState("");


  const [
    businessRationale,
    setBusinessRationale,
  ] = useState("");


  const [
    accessExpiryDate,
    setAccessExpiryDate,
  ] = useState("");


  const [
    gmpTrainingDone,
    setGmpTrainingDone,
  ] = useState("");


  const [
    accessStartDate,
  ] = useState(
    getToday()
  );


  const [
    dateRequested,
  ] = useState(
    getToday()
  );


  /* ======================================================
     PAGE STATUS
     ====================================================== */

  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    loadingDependencies,
    setLoadingDependencies,
  ] = useState(false);


  const [
    lookingUpUser,
    setLookingUpUser,
  ] = useState(false);


  const [
    referenceError,
    setReferenceError,
  ] = useState("");


  const [
    userLookupMessage,
    setUserLookupMessage,
  ] = useState("");


  /* ======================================================
     INITIAL DATA
     ====================================================== */

  useEffect(() => {

    async function loadInitialData() {

      try {

        setLoading(true);

        setReferenceError("");


        const [
          systemData,
          controlledData,
        ] =
          await Promise.all([
            getUarfSystems(),
            getControlledLists(),
          ]);


        setSystems(
          systemData
        );

        setControlledLists(
          controlledData
        );

      } catch (error) {

        console.error(
          error
        );

        setReferenceError(
          "Unable to load UARF reference data."
        );

      } finally {

        setLoading(false);
      }
    }


    loadInitialData();

  }, []);


  /* ======================================================
     SYSTEM CHANGED
     LOAD ROLES + SCOPES
     ====================================================== */

  useEffect(() => {

    async function loadSystemDependencies() {

      if (!systemId) {

        setRoles([]);

        setScopes([]);

        setEnvironments([]);

        return;
      }


      try {

        setLoadingDependencies(
          true
        );

        setReferenceError("");


        const id =
          Number(systemId);


        const [
          roleData,
          scopeData,
        ] =
          await Promise.all([
            getUarfRoles(id),
            getUarfScopes(id),
          ]);


        setRoles(
          roleData
        );

        setScopes(
          scopeData
        );

      } catch (error) {

        console.error(
          error
        );

        setReferenceError(
          "Unable to load roles or scopes for the selected system."
        );

      } finally {

        setLoadingDependencies(
          false
        );
      }
    }


    loadSystemDependencies();

  }, [systemId]);


  /* ======================================================
     SCOPE CHANGED
     LOAD ENVIRONMENTS
     ====================================================== */

  useEffect(() => {

    async function loadEnvironmentData() {

      if (
        !systemId ||
        !scopeCode
      ) {

        setEnvironments([]);

        return;
      }


      try {

        setLoadingDependencies(
          true
        );

        setReferenceError("");


        const data =
          await getUarfEnvironments(
            Number(systemId),
            scopeCode
          );


        setEnvironments(
          data
        );

      } catch (error) {

        console.error(
          error
        );

        setReferenceError(
          "Unable to load environments for the selected scope."
        );

      } finally {

        setLoadingDependencies(
          false
        );
      }
    }


    loadEnvironmentData();

  }, [
    systemId,
    scopeCode,
  ]);


  /* ======================================================
     ACCESS DURATION
     ====================================================== */

  const selectedAccessType =
    controlledLists.accessTypes.find(
      (item) =>
        String(item.id) ===
        accessTypeId
    );


  const isTemporary =
    selectedAccessType?.code
      ?.toUpperCase() ===
      "TEMPORARY" ||

    selectedAccessType?.name
      ?.toLowerCase() ===
      "temporary";


  useEffect(() => {

    if (!isTemporary) {

      setAccessExpiryDate(
        ""
      );
    }

  }, [isTemporary]);


  /* ======================================================
     USER DIRECTORY LOOKUP
     ====================================================== */

  async function handleUserLookup() {

    const username =
      systemUsername.trim();


    if (!username) {

      setDirectoryUser(
        null
      );

      setUserLookupMessage(
        ""
      );

      return;
    }


    try {

      setLookingUpUser(
        true
      );

      setUserLookupMessage(
        ""
      );


      const user =
        await lookupDirectoryUser(
          username
        );


      setDirectoryUser(
        user
      );


      setUserLookupMessage(
        "User found."
      );

    } catch (error) {

      console.error(
        error
      );


      setDirectoryUser(
        null
      );


      setUserLookupMessage(
        "User not found in User Directory."
      );

    } finally {

      setLookingUpUser(
        false
      );
    }
  }


  /* ======================================================
     SYSTEM CHANGE
     ====================================================== */

  function handleSystemChange(
    value: string
  ) {

    setSystemId(
      value
    );

    setRoleId(
      ""
    );

    setScopeCode(
      ""
    );

    setEnvironmentId(
      ""
    );

    setRoles([]);

    setScopes([]);

    setEnvironments([]);
  }


  /* ======================================================
     SCOPE CHANGE
     ====================================================== */

  function handleScopeChange(
    value: string
  ) {

    setScopeCode(
      value
    );

    setEnvironmentId(
      ""
    );

    setEnvironments([]);
  }


  /* ======================================================
     USERNAME CHANGE
     ====================================================== */

  function handleUsernameChange(
    value: string
  ) {

    setSystemUsername(
      value
    );

    setDirectoryUser(
      null
    );

    setUserLookupMessage(
      ""
    );
  }


  /* ======================================================
     PAGE
     ====================================================== */

  return (
    <div className="uarf-form-page">

      <div className="uarf-form-container">

        <button
          type="button"
          className="uarf-form-back"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="uarf-form-header">

          <p className="uarf-form-eyebrow">
            UARF
          </p>

          <h1>
            Live UARF Record
          </h1>

          <p>
            User Access Request Form
          </p>

        </div>


        {referenceError && (

          <div className="uarf-form-error">
            {referenceError}
          </div>

        )}


        {loading ? (

          <div className="uarf-form-loading">
            Loading UARF...
          </div>

        ) : (

          <div className="uarf-form-card">

            {/* =============================================
                REQUEST DETAILS
                ============================================= */}

            <section className="uarf-form-section">

              <div className="uarf-section-heading">

                <h2>
                  Request Details
                </h2>

                <p>
                  Select the system,
                  role, scope and
                  request type.
                </p>

              </div>


              <div className="uarf-fields-grid">

                <div className="uarf-field">

                  <label>
                    System Name
                  </label>

                  <select
                    value={
                      systemId
                    }
                    onChange={(
                      event
                    ) =>
                      handleSystemChange(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select system
                    </option>

                    {systems.map(
                      (system) => (

                        <option
                          key={
                            system.id
                          }
                          value={
                            system.id
                          }
                        >
                          {system.code ||
                            system.name}
                        </option>

                      )
                    )}

                  </select>

                </div>


                <div className="uarf-field">

                  <label>
                    Role Requested
                  </label>

                  <select
                    value={roleId}
                    disabled={
                      !systemId ||
                      loadingDependencies
                    }
                    onChange={(
                      event
                    ) =>
                      setRoleId(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select role
                    </option>

                    {roles.map(
                      (role) => (

                        <option
                          key={
                            role.id
                          }
                          value={
                            role.id
                          }
                        >
                          {role.name}
                        </option>

                      )
                    )}

                  </select>

                </div>


                <div className="uarf-field">

                  <label>
                    Scope Requested
                  </label>

                  <select
                    value={
                      scopeCode
                    }
                    disabled={
                      !systemId ||
                      loadingDependencies
                    }
                    onChange={(
                      event
                    ) =>
                      handleScopeChange(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select scope
                    </option>

                    {scopes.map(
                      (scope) => (

                        <option
                          key={
                            scope.id
                          }
                          value={
                            scope.code
                          }
                        >
                          {scope.code}
                        </option>

                      )
                    )}

                  </select>

                </div>


                <div className="uarf-field">

                  <label>
                    Environment Requested
                  </label>

                  <select
                    value={
                      environmentId
                    }
                    disabled={
                      !scopeCode ||
                      loadingDependencies
                    }
                    onChange={(
                      event
                    ) =>
                      setEnvironmentId(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select environment
                    </option>

                    {environments.map(
                      (
                        environment
                      ) => (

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


                <div className="uarf-field uarf-field-full">

                  <label>
                    Request Type
                  </label>

                  <select
                    value={
                      requestTypeId
                    }
                    onChange={(
                      event
                    ) =>
                      setRequestTypeId(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select request type
                    </option>

                    {controlledLists
                      .requestTypes
                      .map(
                        (item) => (

                          <option
                            key={
                              item.id
                            }
                            value={
                              item.id
                            }
                          >
                            {
                              item.name
                            }
                          </option>

                        )
                      )}

                  </select>

                </div>

              </div>

            </section>


            {/* =============================================
                USER DETAILS
                ============================================= */}

            <section className="uarf-form-section">

              <div className="uarf-section-heading">

                <h2>
                  User Details
                </h2>

                <p>
                  Enter the system
                  username to retrieve
                  the user's directory
                  information.
                </p>

              </div>


              <div className="uarf-fields-grid">

                <div className="uarf-field uarf-field-full">

                  <label>
                    System Username
                  </label>

                  <div className="uarf-lookup-row">

                    <input
                      type="text"
                      value={
                        systemUsername
                      }
                      onChange={(
                        event
                      ) =>
                        handleUsernameChange(
                          event.target
                            .value
                        )
                      }
                      onBlur={() => {
                        if (
                          systemUsername.trim()
                        ) {
                          handleUserLookup();
                        }
                      }}
                      placeholder="Enter username or email"
                    />


                    <button
                      type="button"
                      className="uarf-lookup-button"
                      onClick={
                        handleUserLookup
                      }
                      disabled={
                        lookingUpUser
                      }
                    >
                      {lookingUpUser
                        ? "Looking..."
                        : "Lookup"}
                    </button>

                  </div>


                  {userLookupMessage && (

                    <span
                      className={
                        directoryUser
                          ? "uarf-lookup-success"
                          : "uarf-lookup-warning"
                      }
                    >
                      {
                        userLookupMessage
                      }
                    </span>

                  )}

                </div>


                <div className="uarf-field">

                  <label>
                    User Full Name
                  </label>

                  <input
                    type="text"
                    value={
                      directoryUser
                        ?.fullName ??
                      ""
                    }
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    User Job Title
                  </label>

                  <input
                    type="text"
                    value={
                      directoryUser
                        ?.jobTitle ??
                      ""
                    }
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    User Department
                  </label>

                  <input
                    type="text"
                    value={
                      directoryUser
                        ?.department ??
                      ""
                    }
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    User Type
                  </label>

                  <select
                    value={
                      userTypeId
                    }
                    onChange={(
                      event
                    ) =>
                      setUserTypeId(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select user type
                    </option>

                    {controlledLists
                      .userTypes
                      .map(
                        (item) => (

                          <option
                            key={
                              item.id
                            }
                            value={
                              item.id
                            }
                          >
                            {
                              item.name
                            }
                          </option>

                        )
                      )}

                  </select>

                </div>

              </div>

            </section>


            {/* =============================================
                ACCESS DETAILS
                ============================================= */}

            <section className="uarf-form-section">

              <div className="uarf-section-heading">

                <h2>
                  Access Details
                </h2>

              </div>


              <div className="uarf-fields-grid">

                <div className="uarf-field">

                  <label>
                    Access Duration
                  </label>

                  <select
                    value={
                      accessTypeId
                    }
                    onChange={(
                      event
                    ) =>
                      setAccessTypeId(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select access duration
                    </option>

                    {controlledLists
                      .accessTypes
                      .map(
                        (item) => (

                          <option
                            key={
                              item.id
                            }
                            value={
                              item.id
                            }
                          >
                            {
                              item.name
                            }
                          </option>

                        )
                      )}

                  </select>

                </div>


                <div className="uarf-field">

                  <label>
                    GMP Training Done
                  </label>

                  <select
                    value={
                      gmpTrainingDone
                    }
                    onChange={(
                      event
                    ) =>
                      setGmpTrainingDone(
                        event.target
                          .value
                      )
                    }
                  >

                    <option value="">
                      Select
                    </option>

                    <option value="YES">
                      Yes
                    </option>

                    <option value="NO">
                      No
                    </option>

                  </select>

                </div>


                <div className="uarf-field uarf-field-full">

                  <label>
                    Business Rationale
                  </label>

                  <textarea
                    value={
                      businessRationale
                    }
                    onChange={(
                      event
                    ) =>
                      setBusinessRationale(
                        event.target
                          .value
                      )
                    }
                    placeholder="Enter business rationale"
                    rows={4}
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    Access Start Date
                  </label>

                  <input
                    type="date"
                    value={
                      accessStartDate
                    }
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    Access Expiry Date
                  </label>

                  <input
                    type="date"
                    value={
                      accessExpiryDate
                    }
                    disabled={
                      !isTemporary
                    }
                    onChange={(
                      event
                    ) =>
                      setAccessExpiryDate(
                        event.target
                          .value
                      )
                    }
                  />

                  {!isTemporary && (

                    <span className="uarf-field-hint">
                      Available only
                      for Temporary
                      access.
                    </span>

                  )}

                </div>

              </div>

            </section>


            {/* =============================================
                APPROVAL & EXECUTION
                ============================================= */}

            <section className="uarf-form-section">

              <div className="uarf-section-heading">

                <h2>
                  Approval &amp; Execution
                </h2>

                <p>
                  These fields will be
                  completed by the
                  approval workflow.
                </p>

              </div>


              <div className="uarf-fields-grid">

                <div className="uarf-field">

                  <label>
                    Date Requested
                  </label>

                  <input
                    type="date"
                    value={
                      dateRequested
                    }
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    Requester
                  </label>

                  <input
                    type="text"
                    value=""
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    QA Manager
                  </label>

                  <input
                    type="text"
                    value=""
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    System Owner
                  </label>

                  <input
                    type="text"
                    value=""
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    Date Approved
                  </label>

                  <input
                    type="text"
                    value=""
                    placeholder="—"
                    readOnly
                  />

                </div>


                <div className="uarf-field">

                  <label>
                    Date Executed
                  </label>

                  <input
                    type="text"
                    value=""
                    placeholder="—"
                    readOnly
                  />

                </div>

              </div>

            </section>

          </div>

        )}

      </div>

    </div>
  );
}


export default LiveUarfRecord;