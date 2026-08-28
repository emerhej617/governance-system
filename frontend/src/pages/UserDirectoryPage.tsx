import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getDirectoryUsers,
  type DirectoryUser,
} from "../services/userDirectoryService";

import "./UserDirectoryPage.css";


type UserDirectoryPageProps = {
  onBack: () => void;
};


function displayValue(
  value:
    | string
    | null
    | undefined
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


function UserDirectoryPage({
  onBack,
}: UserDirectoryPageProps) {

  const [
    users,
    setUsers,
  ] = useState<DirectoryUser[]>([]);


  const [
    search,
    setSearch,
  ] = useState("");


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    error,
    setError,
  ] = useState("");


  async function loadUsers() {

    try {

      setLoading(true);

      setError("");


      const data =
        await getDirectoryUsers();


      setUsers(data);

    } catch (err) {

      console.error(err);


      setError(
        "Unable to load User Directory."
      );

    } finally {

      setLoading(false);
    }
  }


  useEffect(() => {

    loadUsers();

  }, []);


  const filteredUsers =
    useMemo(() => {

      const value =
        search
          .trim()
          .toLowerCase();


      if (!value) {
        return users;
      }


      return users.filter(
        (user) => {

          return (
            user.systemUsername
              .toLowerCase()
              .includes(value) ||

            user.fullName
              .toLowerCase()
              .includes(value) ||

            (
              user.jobTitle ?? ""
            )
              .toLowerCase()
              .includes(value) ||

            (
              user.department ?? ""
            )
              .toLowerCase()
              .includes(value)
          );
        }
      );

    }, [users, search]);


  return (
    <div className="directory-page">

      <div className="directory-container">

        <button
          type="button"
          className="directory-back-button"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="directory-header">

          <div>

            <p className="directory-eyebrow">
              UARF
            </p>


            <h1>
              User Directory
            </h1>


            <p className="directory-subtitle">
              User information used
              by Live UARF lookup.
            </p>

          </div>


          <div className="directory-search">

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search user..."
            />

          </div>

        </div>


        {error && (

          <div className="directory-error">
            {error}
          </div>

        )}


        {loading ? (

          <div className="directory-message">
            Loading User Directory...
          </div>

        ) : (

          <div className="directory-table-card">

            <div className="directory-table-scroll">

              <table className="directory-table">

                <thead>

                  <tr>

                    <th>
                      System Username
                    </th>

                    <th>
                      User Full Name
                    </th>

                    <th>
                      User Job Title
                    </th>

                    <th>
                      User Department
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredUsers.length ===
                  0 ? (

                    <tr>

                      <td
                        colSpan={4}
                        className="directory-empty"
                      >
                        No users found.
                      </td>

                    </tr>

                  ) : (

                    filteredUsers.map(
                      (user) => (

                        <tr
                          key={user.id}
                        >

                          <td>
                            <strong>
                              {
                                user.systemUsername
                              }
                            </strong>
                          </td>


                          <td>
                            {
                              user.fullName
                            }
                          </td>


                          <td>
                            {displayValue(
                              user.jobTitle
                            )}
                          </td>


                          <td>
                            {displayValue(
                              user.department
                            )}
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

    </div>
  );
}


export default UserDirectoryPage;