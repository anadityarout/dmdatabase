// @ts-nocheck
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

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
  fixture: string;
  controlSubSystem: string;
  noOfControlPanels: string;
  rows: ControlScheduleRow[];
};

const normalizeControlSchedule = (item) => ({
  ...item,
  metadata:
    typeof item.metadata === "object"
      ? JSON.stringify(item.metadata)
      : item.metadata,
});

export const GetAllControlSchedules = async (cacheOverride) => {
  if (cacheOverride) {
    return [
      ...JSON.parse(getValueFromStorage(StorageKeys.controlSchedules, [])),
    ];
  }

  setValueInStorage(
    StorageKeys.lastRefreshControlSchedules,
    Date.now().toString()
  );

  const response = await fetch(CONTROL_SCHEDULE_API, {
    method: "GET",
    mode: "cors",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const responseJson = await response.json();
  const normalized = responseJson.map(normalizeControlSchedule);

  setValueInStorage(
    StorageKeys.controlSchedules,
    JSON.stringify(normalized)
  );

  return normalized;
};

export const StartEditingControlSchedule = async (
  id,
  metadata,
  version,
  action
) => {
  const payload = {
    id: id,
    currentAction: action,
    currentUser: getValueFromStorage(StorageKeys.userId) || "temp-user",
    loginToken: getValueFromStorage(StorageKeys.token) || "temp-token",
    metadata: JSON.stringify(metadata),
    version: version,
  };

  try {
    const response = await fetch(CONTROL_SCHEDULE_API, {
      method: "POST",
      mode: "cors",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    let responseJson;
    try {
      responseJson = JSON.parse(responseText);
    } catch (e) {
      console.error("Control schedule API returned invalid JSON:", responseText);
      throw new Error("Server returned invalid data");
    }

    if (responseJson.version !== undefined) {
      return normalizeControlSchedule(responseJson);
    }

    throw new Error(
      responseJson.message || "Failed to create control schedule"
    );
  } catch (error) {
    console.error("Control schedule network error:", error);
    throw new Error("Cannot connect to server. Check internet connection.");
  }
};

export const UpdateControlSchedule = async (id, metadata) => {
  const response = await fetch(`${CONTROL_SCHEDULE_API}?id=${id}`, {
    method: "POST",
    mode: "cors",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      metadata: JSON.stringify(metadata),
      currentUser: "NONE",
    }),
  });

  return response.ok;
};

export const DeleteControlSchedule = async (id) => {
  const response = await fetch(CONTROL_SCHEDULE_API, {
    method: "POST",
    mode: "cors",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      currentAction: "delete",
      requesterId: getValueFromStorage(StorageKeys.userId),
      loginToken: getValueFromStorage(StorageKeys.token),
    }),
  });

  return response.ok;
};
