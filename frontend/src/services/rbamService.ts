export type RbamRole = {
  roleId: number;

  roleName: string;

  privileges: string;

  targetJobFunctions: string;

  conflictsWith: string;
};


export type CreateRbamRoleRequest = {
  roleName: string;

  privilegeNames: string[];

  jobFunctionNames: string[];

  conflictNames: string[];
};


const API_URL =
  "http://localhost:8080/api/rbam";


/* =========================================================
   GET ALL
   ========================================================= */

export async function getRbamRoles():
Promise<RbamRole[]> {

  const response =
    await fetch(
      API_URL
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to load RBAM roles."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function createRbamRole(
  request:
    CreateRbamRoleRequest
): Promise<RbamRole> {

  const response =
    await fetch(
      API_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify(
            request
          ),
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to create RBAM role."
    );
  }


  return response.json();
}


/* =========================================================
   REMOVE
   ========================================================= */

export async function removeRbamRole(
  roleId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${roleId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove RBAM role."
    );
  }
}