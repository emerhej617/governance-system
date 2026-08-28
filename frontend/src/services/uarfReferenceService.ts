export type UarfSystem = {
  id: number;
  code: string;
  name: string;
};

export type UarfRole = {
  id: number;
  name: string;
};

export type UarfScope = {
  id: number;
  code: string;
  name: string;
};

export type UarfEnvironment = {
  id: number;
  code: string;
  name: string;
};

const API_URL =
  "http://localhost:8080/api/uarf-reference";

type ApiRow = Record<string, unknown>;


/* =========================================================
   HELPERS
   ========================================================= */

function getNumber(
  row: ApiRow,
  keys: string[]
): number {

  for (const key of keys) {

    const value = row[key];

    if (typeof value === "number") {
      return value;
    }

    if (
      typeof value === "string" &&
      value.trim() !== "" &&
      !Number.isNaN(Number(value))
    ) {
      return Number(value);
    }
  }

  return 0;
}


function getString(
  row: ApiRow,
  keys: string[]
): string {

  for (const key of keys) {

    const value = row[key];

    if (
      typeof value === "string" &&
      value.trim() !== ""
    ) {
      return value;
    }
  }

  return "";
}


/* =========================================================
   SYSTEMS
   ========================================================= */

export async function getUarfSystems(): Promise<
  UarfSystem[]
> {

  const response =
    await fetch(
      `${API_URL}/systems`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to load UARF systems"
    );
  }

  const data: ApiRow[] =
    await response.json();

  return data.map((row) => ({

    id: getNumber(
      row,
      [
        "id",
        "systemId",
        "system_id",
      ]
    ),

    code: getString(
      row,
      [
        "code",
        "systemCode",
        "system_code",
      ]
    ),

    name: getString(
      row,
      [
        "name",
        "systemName",
        "system_name",
      ]
    ),

  }));
}


/* =========================================================
   ROLES
   DEPENDS ON SYSTEM
   ========================================================= */

export async function getUarfRoles(
  systemId: number
): Promise<UarfRole[]> {

  const response =
    await fetch(
      `${API_URL}/roles?systemId=${systemId}`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to load UARF roles"
    );
  }

  const data: ApiRow[] =
    await response.json();

  return data.map((row) => ({

    id: getNumber(
      row,
      [
        "id",
        "roleId",
        "role_id",
      ]
    ),

    name: getString(
      row,
      [
        "name",
        "roleName",
        "role_name",
      ]
    ),

  }));
}


/* =========================================================
   SCOPES
   DEPENDS ON SYSTEM
   ========================================================= */

export async function getUarfScopes(
  systemId: number
): Promise<UarfScope[]> {

  const response =
    await fetch(
      `${API_URL}/scopes?systemId=${systemId}`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to load UARF scopes"
    );
  }

  const data: ApiRow[] =
    await response.json();

  return data.map((row) => {

    const code =
      getString(
        row,
        [
          "code",
          "scopeCode",
          "scope",
          "scope_code",
        ]
      );

    return {

      id: getNumber(
        row,
        [
          "id",
          "scopeId",
          "systemScopeId",
          "system_scope_id",
        ]
      ),

      code,

      name:
        getString(
          row,
          [
            "name",
            "scopeName",
            "scope_name",
          ]
        ) || code,

    };
  });
}


/* =========================================================
   ENVIRONMENTS
   DEPENDS ON SYSTEM + SCOPE
   ========================================================= */

export async function getUarfEnvironments(
  systemId: number,
  scopeCode: string
): Promise<UarfEnvironment[]> {

  const response =
    await fetch(
      `${API_URL}/environments?systemId=${systemId}&scopeCode=${encodeURIComponent(
        scopeCode
      )}`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to load UARF environments"
    );
  }

  const data: ApiRow[] =
    await response.json();

  return data.map((row) => {

    const code =
      getString(
        row,
        [
          "code",
          "environmentCode",
          "environment_code",
        ]
      );

    return {

      id: getNumber(
        row,
        [
          "id",
          "environmentId",
          "environment_id",
        ]
      ),

      code,

      name:
        getString(
          row,
          [
            "name",
            "environmentName",
            "environment_name",
          ]
        ) || code,

    };
  });
}