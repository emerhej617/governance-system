export type AssetEquipmentManagementRecord = {
  assetEquipmentManagementId: number;

  discrepanciesDamagesNonConformingGoods: string;

  procurementSupplierNotification: string;

  resolutionPriorToAcceptance: string;

  assetTag: string;

  amsRegistration: string;

  secureStorageLocation: string;
};


export type CreateAssetEquipmentManagementRecord = {
  discrepanciesDamagesNonConformingGoods: string;

  procurementSupplierNotification: string;

  resolutionPriorToAcceptance: string;

  assetTag: string;

  amsRegistration: string;

  secureStorageLocation: string;
};


const API_URL =
  "http://localhost:8080/api/asset-equipment-management";


/* =========================================================
   GET ALL
   ========================================================= */

export async function
getAssetEquipmentManagementRecords(): Promise<
  AssetEquipmentManagementRecord[]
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
        "Unable to load Equipment Management records."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function
createAssetEquipmentManagementRecord(
  record:
    CreateAssetEquipmentManagementRecord
): Promise<
  AssetEquipmentManagementRecord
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
        "Unable to save Equipment Management record."
    );
  }


  return response.json();
}


/* =========================================================
   DELETE PERMANENTLY
   ========================================================= */

export async function
deleteAssetEquipmentManagementRecord(
  assetEquipmentManagementId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${assetEquipmentManagementId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove Equipment Management record."
    );
  }
}