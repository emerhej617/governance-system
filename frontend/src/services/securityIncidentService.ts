export type SecurityIncidentRecord = {
  securityIncidentId: number;

  incidentReference: string;

  incidentDate: string;

  incidentTime: string;

  description: string;

  affectedSystems: string[];

  severity: string;

  responsibleOfficer: string;

  rootCause: string;

  correctiveActionsTaken: string;

  resolutionSignOff: string;

  createdAt?: string;
};


export type CreateSecurityIncidentRecord = {
  incidentReference: string;

  incidentDate: string;

  incidentTime: string;

  description: string;

  affectedSystems: string[];

  severity: string;

  responsibleOfficer: string;

  rootCause: string;

  correctiveActionsTaken: string;

  resolutionSignOff: string;
};


const API_URL =
  "http://localhost:8080/api/security-incidents";


/* =========================================================
   GET ALL ACTIVE INCIDENTS
   ========================================================= */

export async function
getSecurityIncidents(): Promise<
  SecurityIncidentRecord[]
> {

  const response =
    await fetch(
      API_URL
    );


  if (!response.ok) {

    throw new Error(
      "Unable to load Security Incidents."
    );
  }


  return response.json();
}


/* =========================================================
   CREATE INCIDENT
   ========================================================= */

export async function
createSecurityIncident(
  incident:
    CreateSecurityIncidentRecord
): Promise<
  SecurityIncidentRecord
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
            incident
          ),
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
      "Unable to save Security Incident."
    );
  }


  return response.json();
}


/* =========================================================
   REMOVE INCIDENT
   ========================================================= */

export async function
removeSecurityIncident(
  securityIncidentId: number
): Promise<void> {

  const response =
    await fetch(
      `${API_URL}/${securityIncidentId}/remove`,
      {
        method: "PUT",
      }
    );


  if (!response.ok) {

    const message =
      await response.text();


    throw new Error(
      message ||
      "Unable to remove Security Incident."
    );
  }
}