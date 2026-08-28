export type DirectoryUser = {
  id: number;

  systemUsername: string;

  fullName: string;

  jobTitle:
    | string
    | null;

  department:
    | string
    | null;
};


const API_URL =
  "http://localhost:8080/api/user-directory";


export async function getDirectoryUsers(): Promise<
  DirectoryUser[]
> {
  const response =
    await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load User Directory"
    );
  }

  return response.json();
}


export async function lookupDirectoryUser(
  systemUsername: string
): Promise<DirectoryUser> {

  const response =
    await fetch(
      `${API_URL}/lookup?systemUsername=${encodeURIComponent(
        systemUsername
      )}`
    );


  if (!response.ok) {
    throw new Error(
      "User not found"
    );
  }


  return response.json();
}