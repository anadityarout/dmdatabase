// @ts-nocheck
import { getUuid } from "pdfjs-dist";
import {
  getValueFromStorage,
  setValueInStorage,
  StorageKeys,
} from "../storage/StorageUtils";

const CONTROL_SCHEDULE_API =
  "https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/control-schedule";

export type ControlScheduleRow = {
  domain: string;
  controlGroup: string;
  circuit: string;
  fixture: string;
  qty: string;
  units: string;
  watt: string;
  total: string;
  controlType: string;
  drivers: string;
  driverWatt: string;
  area: string;
  OnTiming: string;
};

 export type ControlScheduleMetadata = {
  project: string;
  date: string;
  stage: string;
  revision: string;
  location: string;
  dwgRef: string;
  area: string;
  areas: string[];

  areaData?: {
  [key: string]: {
    date?: string;
    location?: string;
    stage?: string;
    revision?: string;
    dwgRef?: string;

    controlSubSystem: string;
    noOfControlPanels: string;
    areaType: string;
    rows: ControlScheduleRow[];
  };
};

  fixture: string;
  controlSubSystem: string;
  noOfControlPanels: string;
  areaType: string;
  rows: ControlScheduleRow[];
};

const normalizeControlSchedule = (item: any) => ({
  ...item,

  metadata:
    typeof item.metadata === "object"
      ? JSON.stringify(item.metadata)
      : item.metadata,
});


export const GetAllControlSchedules = async (
  cacheOverride = false
) => {

  try {

    if (cacheOverride) {

      return JSON.parse(
        getValueFromStorage(
          StorageKeys.controlSchedules,
          "[]"
        )
      );
    }

    const response = await fetch(CONTROL_SCHEDULE_API, {
      method: "GET",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const responseJson = await response.json();

    const normalized = responseJson.map(
      normalizeControlSchedule
    );

    setValueInStorage(
      StorageKeys.controlSchedules,
      JSON.stringify(normalized)
    );

    return normalized;

  } catch (error) {

    console.error("GET ERROR", error);

    return [];
  }
};



export const StartEditingControlSchedule = async (
  id,
  metadata,
  version = 0,
  action = "create"
) => {

  const payload = {

    id: id || getUuid(),

    currentAction: action,

    currentUser:
      getValueFromStorage(StorageKeys.userId) ||
      "temp-user",

    loginToken:
      getValueFromStorage(StorageKeys.token) ||
      "temp-token",

    metadata: JSON.stringify(metadata || {}),

    version: Number(version ?? 0),
  };

  console.log("CREATE PAYLOAD", payload);

  try {

    const response = await fetch(
      CONTROL_SCHEDULE_API,
      {
        method: "POST",
        mode: "cors",

        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      }
    );

    const responseText = await response.text();

    console.log("CREATE RESPONSE", responseText);

    let responseJson;

    try {

      responseJson = JSON.parse(responseText);

    } catch (e) {

      throw new Error(
        "Server returned invalid JSON"
      );
    }

    if (response.ok) {

  return normalizeControlSchedule(
    responseJson
  );
}

// ✅ handle already-edit case
if (
  responseText.includes("edit") ||
  responseText.includes("already")
) {

  return {
    id,
    version,
    metadata: JSON.stringify(metadata),
    currentAction: "edit",
  };
}

throw new Error(
  responseJson.message ||
  "Create failed"
);

  } catch (error) {

    console.error(
      "CREATE ERROR",
      error
    );

    throw error;
  }
};



 export const UpdateControlSchedule = async (
  id,
  metadata,
    version

) => {

  try {

    const payload = {

      id: id,

      currentAction: "done",

      currentUser:
        getValueFromStorage(StorageKeys.userId) ||
        "temp-user",

      loginToken:
        getValueFromStorage(StorageKeys.token) ||
        "temp-token",

      metadata: JSON.stringify({
  project: metadata.project || "",
  date: metadata.date || "",
  stage: metadata.stage || "",
  revision: metadata.revision || "",
  location: metadata.location || "",
  dwgRef: metadata.dwgRef || "",

  area: metadata.area || "",
  areas: metadata.areas || [],

  // ADD THIS
  areaData: metadata.areaData || {},

  fixture: metadata.fixture || "",
  controlSubSystem:
    metadata.controlSubSystem || "",

  noOfControlPanels:
    metadata.noOfControlPanels || "",

  areaType:
    metadata.areaType || "Indoor",

  rows: metadata.rows || [],
}),
      version: Number(version ?? 0),
    };

    console.log(
  "AREA DATA BEFORE SAVE",
  metadata.areaData
);

console.log(
  "UPDATE PAYLOAD",
  payload
);

    const response = await fetch(
      CONTROL_SCHEDULE_API,
      {
        method: "POST",

        mode: "cors",

        headers: {
          Accept: "application/json",
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(payload),
      }
    );

    const text = await response.text();

console.log(
  "UPDATE STATUS",
  response.status
);

console.log(
  "UPDATE RESPONSE",
  text
);

let responseJson = {};

try {

  responseJson = JSON.parse(text);

} catch (e) {

  console.error(
    "INVALID JSON",
    text
  );
}

if (!response.ok) {

  throw new Error(
    responseJson.message || text
  );
}

return normalizeControlSchedule(
  responseJson
);

  } catch (error) {

    console.error(
      "UPDATE ERROR",
      error
    );

    throw error;
  }
};


export const DeleteControlSchedule = async (
  id
) => {

  const payload = {

    id: id,

    currentAction: "delete",

    requesterId:
      getValueFromStorage(StorageKeys.userId) ||
      "temp-user",

    loginToken:
      getValueFromStorage(StorageKeys.token) ||
      "temp-token",
  };

  console.log("DELETE PAYLOAD", payload);

  try {

    const response = await fetch(
      CONTROL_SCHEDULE_API,
      {
        method: "POST",

        mode: "cors",

        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      }
    );

    const text = await response.text();

    console.log("DELETE RESPONSE", text);

    return response.ok;

  } catch (error) {

    console.error(
      "DELETE ERROR",
      error
    );

    return false;
  }
};