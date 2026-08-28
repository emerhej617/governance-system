export type ConfigurationBaselineRecord = {
  configurationBaselineId: number;

  configurationItemName: string;

  uniqueId: string;

  module: string;

  environments: string[];

  effectiveDate: string | null;

  approvalRef: string | null;

  configurationValues: string | null;

  createdAt?: string;

  updatedAt?: string;
};


export type CreateConfigurationBaselineRecord = {
  configurationItemName: string;

  uniqueId: string;

  module: string;

  environments: string[];

  effectiveDate: string;

  approvalRef: string;

  configurationValues: string;
};


const API_URL =
  "http://localhost:8080/api/configuration-baseline";


/* =========================================================
   GET ALL RECORDS
   ========================================================= */

export async function
getConfigurationBaselineRecords(): Promise<
  ConfigurationBaselineRecord[]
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
        "Unable to load Configuration Baseline Register."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE RECORD
   ========================================================= */

export async function
createConfigurationBaselineRecord(
  record:
    CreateConfigurationBaselineRecord
): Promise<
  ConfigurationBaselineRecord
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
        "Unable to save Configuration Baseline record."
    );
  }


  return response.json();
}


/* =========================================================
   PERMANENTLY DELETE RECORD FROM POSTGRESQL
   ========================================================= */

export async function
removeConfigurationBaselineRecord(
  configurationBaselineId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${configurationBaselineId}`,
      {
        method: "DELETE",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
        "Unable to remove Configuration Baseline record."
    );
  }
}