export type AssetHardwareInventoryRecord = {
  hardwareInventoryId: number;

  equipmentId: string;

  assetsId: string;

  type: string;

  manufacturer: string;

  modelName: string;

  serialNumber: string;

  vendor: string;

  purchaseDate: string;
};


export type CreateAssetHardwareInventoryRecord = {
  equipmentId: string;

  assetsId: string;

  type: string;

  manufacturer: string;

  modelName: string;

  serialNumber: string;

  vendor: string;

  purchaseDate: string;
};


const API_URL =
  "http://localhost:8080/api/asset-hardware-inventory";


/* =========================================================
   GET ALL
   ========================================================= */

export async function
getAssetHardwareInventoryRecords(): Promise<
  AssetHardwareInventoryRecord[]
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
        "Unable to load Hardware Inventory records."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function
createAssetHardwareInventoryRecord(
  record:
    CreateAssetHardwareInventoryRecord
): Promise<
  AssetHardwareInventoryRecord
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
        "Unable to save Hardware Inventory record."
    );
  }


  return response.json();
}


/* =========================================================
   PERMANENT DELETE
   ========================================================= */

export async function
deleteAssetHardwareInventoryRecord(
  hardwareInventoryId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${hardwareInventoryId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove Hardware Inventory record."
    );
  }
}