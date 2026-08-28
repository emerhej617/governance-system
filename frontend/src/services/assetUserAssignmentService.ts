export type AssetUserAssignmentRecord = {
  assetUserAssignmentId: number;

  assetTag: string;

  deviceDescription: string;

  assignedUser: string;

  department: string;

  assignmentDate: string;
};


export type CreateAssetUserAssignmentRecord = {
  assetTag: string;

  deviceDescription: string;

  assignedUser: string;

  department: string;

  assignmentDate: string;
};


const API_URL =
  "http://localhost:8080/api/asset-user-assignment";


/* =========================================================
   GET ALL
   ========================================================= */

export async function
getAssetUserAssignmentRecords(): Promise<
  AssetUserAssignmentRecord[]
> {

  const response =
    await fetch(
      API_URL
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to load User Assignment records."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function
createAssetUserAssignmentRecord(
  record:
    CreateAssetUserAssignmentRecord
): Promise<
  AssetUserAssignmentRecord
> {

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
            record
          ),
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to save User Assignment record."
    );
  }


  return response.json();
}


/* =========================================================
   DELETE PERMANENTLY
   ========================================================= */

export async function
deleteAssetUserAssignmentRecord(
  assetUserAssignmentId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${assetUserAssignmentId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove User Assignment record."
    );
  }
}