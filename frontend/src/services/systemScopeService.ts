export type SystemScopeRow = {
  systemScopeId: number;

  systemId: number;

  systemCode: string;

  systemName: string;

  scope: string;

  environmentId: number;

  environment: string;
};


export type ScopeOption = {
  id: number;

  code: string;

  name: string;
};


export type CreateSystemScope = {
  systemId: number;

  scope: string;

  environmentId: number;
};


const API_URL =
  "http://localhost:8080/api/system-scope";


/* =========================================================
   GET ALL
   ========================================================= */

export async function getSystemScopes(): Promise<
  SystemScopeRow[]
> {

  const response =
    await fetch(
      API_URL
    );


  if (!response.ok) {

    throw new Error(
      "Failed to load System Scope"
    );
  }


  return response.json();
}


/* =========================================================
   SYSTEM OPTIONS
   ========================================================= */

export async function getScopeSystems(): Promise<
  ScopeOption[]
> {

  const response =
    await fetch(
      `${API_URL}/systems`
    );


  if (!response.ok) {

    throw new Error(
      "Failed to load systems"
    );
  }


  return response.json();
}


/* =========================================================
   ENVIRONMENT OPTIONS
   ========================================================= */

export async function getScopeEnvironments(): Promise<
  ScopeOption[]
> {

  const response =
    await fetch(
      `${API_URL}/environments`
    );


  if (!response.ok) {

    throw new Error(
      "Failed to load environments"
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function createSystemScope(
  data: CreateSystemScope
): Promise<SystemScopeRow> {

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
            data
          ),
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Failed to create System Scope"
    );
  }


  return response.json();
}


/* =========================================================
   REMOVE
   ========================================================= */

export async function removeSystemScope(
  systemScopeId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${systemScopeId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Failed to remove System Scope"
    );
  }
}