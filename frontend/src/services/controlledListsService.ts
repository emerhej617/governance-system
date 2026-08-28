export type ControlledOption = {
  id: number;
  code: string;
  name: string;
};


export type ControlledLists = {
  requestTypes: ControlledOption[];
  passwordPolicies: ControlledOption[];
  userTypes: ControlledOption[];
  accessTypes: ControlledOption[];
};


export type ControlledListType =
  | "REQUEST_TYPE"
  | "PASSWORD_POLICY"
  | "USER_TYPE"
  | "ACCESS_TYPE";


const API_URL =
  "http://localhost:8080/api/controlled-lists";


/* =========================================================
   GET ALL
   ========================================================= */

export async function getControlledLists():
Promise<ControlledLists> {

  const response =
    await fetch(
      API_URL
    );


  if (!response.ok) {

    throw new Error(
      "Failed to load Controlled Lists"
    );
  }


  return response.json();
}


/* =========================================================
   ADD VALUE
   ========================================================= */

export async function addControlledValue(
  listType: ControlledListType,
  value: string
): Promise<ControlledLists> {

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
            {
              listType,
              value,
            }
          ),
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Failed to add controlled value"
    );
  }


  return response.json();
}


/* =========================================================
   REMOVE VALUE
   ========================================================= */

export async function removeControlledValue(
  listType: ControlledListType,
  id: number
): Promise<ControlledLists> {

  const response =
    await fetch(
      `${API_URL}/${listType}/${id}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Failed to remove controlled value"
    );
  }


  return response.json();
}