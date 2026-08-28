export type SodConflict = {
  sodConflictId: number;

  functionA: string;

  functionB: string;

  riskIfCombined: string;
};

export type CreateSodConflict = {
  functionA: string;

  functionB: string;

  riskIfCombined: string;
};

const API_URL =
  "http://localhost:8080/api/sod";


export async function getSodConflicts(): Promise<
  SodConflict[]
> {
  const response =
    await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load SoD conflicts"
    );
  }

  return response.json();
}


export async function createSodConflict(
  conflict: CreateSodConflict
): Promise<SodConflict> {
  const response =
    await fetch(
      API_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(
          conflict
        ),
      }
    );

  if (!response.ok) {
    const message =
      await response.text();

    throw new Error(
      message ||
        "Failed to create SoD conflict"
    );
  }

  return response.json();
}