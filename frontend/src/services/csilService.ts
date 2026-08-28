export type CsilSystem = {
  systemId: number;
  systemCode: string;
  systemName: string;

  businessOwnerId:
    | number
    | null;

  businessOwnerName:
    | string
    | null;

  systemOwnerId:
    | number
    | null;

  systemOwnerName:
    | string
    | null;

  dataStewardId:
    | number
    | null;

  dataStewardName:
    | string
    | null;

  goLiveDate:
    | string
    | null;

  passwordPolicyId:
    | number
    | null;

  passwordPolicyName:
    | string
    | null;

  mfaEnabled: boolean;

  backupStrategy:
    | string
    | null;

  backupReplicationStrategy:
    | string
    | null;

  active: boolean;
};

const API_URL =
  "http://localhost:8080/api/csil";

export async function getCsilSystems(): Promise<
  CsilSystem[]
> {
  const response =
    await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load CSIL systems"
    );
  }

  return response.json();
}