export type AccessRequest = {
  accessRequestId: number;
  requestReference: string | null;

  systemId: number;
  requestTypeId: number;

  systemUsername: string | null;

  userFullName: string;
  userJobTitle: string | null;
  userDepartmentId: number | null;

  userTypeId: number;
  accessTypeId: number;

  scopeCode: string | null;
  environmentId: number | null;

  businessRationale: string | null;

  accessStartDate: string | null;
  accessExpiryDate: string | null;

  gmpTrainingDone: boolean | null;

  requesterId: number;

  requestStatus: string;

  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

const API_URL =
  "http://localhost:8080/api/access-requests";

export async function getAccessRequests(): Promise<
  AccessRequest[]
> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load access requests"
    );
  }

  return response.json();
}