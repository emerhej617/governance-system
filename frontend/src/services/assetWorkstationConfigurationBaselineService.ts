export type AssetWorkstationConfigurationBaselineRecord = {
  assetWorkstationConfigurationBaselineId: number;

  approvedLicensedOperatingSystem: string;

  domainMembership: string;

  securityPolicyEnforcement: string;

  approvedAntivirus: string;

  deploymentApprovedStandardApplications: string;

  automatedBackupAgentsConfiguration: string;
};


export type CreateAssetWorkstationConfigurationBaselineRecord = {
  approvedLicensedOperatingSystem: string;

  domainMembership: string;

  securityPolicyEnforcement: string;

  approvedAntivirus: string;

  deploymentApprovedStandardApplications: string;

  automatedBackupAgentsConfiguration: string;
};


const API_URL =
  "http://localhost:8080/api/asset-workstation-configuration-baseline";


/* =========================================================
   GET ALL
   ========================================================= */

export async function
getAssetWorkstationConfigurationBaselineRecords(): Promise<
  AssetWorkstationConfigurationBaselineRecord[]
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
        "Unable to load Workstation Configuration Baseline records."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE
   ========================================================= */

export async function
createAssetWorkstationConfigurationBaselineRecord(
  record:
    CreateAssetWorkstationConfigurationBaselineRecord
): Promise<
  AssetWorkstationConfigurationBaselineRecord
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
        "Unable to save Workstation Configuration Baseline record."
    );
  }


  return response.json();
}


/* =========================================================
   PERMANENT DELETE
   ========================================================= */

export async function
deleteAssetWorkstationConfigurationBaselineRecord(
  assetWorkstationConfigurationBaselineId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${assetWorkstationConfigurationBaselineId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove Workstation Configuration Baseline record."
    );
  }
}