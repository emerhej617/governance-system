export type AssetInventoryScopeRecord = {
  assetInventoryScopeId: number;

  category: string;

  examples: string;

  owner: string;

  reviewFrequency: string;
};


export type CreateAssetInventoryScopeRecord = {
  category: string;

  examples: string;

  owner: string;

  reviewFrequency: string;
};


const API_URL =
  "http://localhost:8080/api/asset-inventory-scope";


/* =========================================================
   GET ALL
   ========================================================= */

export async function
getAssetInventoryScopeRecords(): Promise<
  AssetInventoryScopeRecord[]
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
        "Unable to load Inventory Scope."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function
createAssetInventoryScopeRecord(
  record:
    CreateAssetInventoryScopeRecord
): Promise<
  AssetInventoryScopeRecord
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
        "Unable to save Inventory Scope record."
    );
  }


  return response.json();
}


/* =========================================================
   DELETE PERMANENTLY
   ========================================================= */

export async function
deleteAssetInventoryScopeRecord(
  assetInventoryScopeId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${assetInventoryScopeId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove Inventory Scope record."
    );
  }
}