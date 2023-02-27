import axios from "axios";
import type { APIResult, LinkPayload, SessionPayload } from "~types";

const SUMMON_API_BASE = "http://localhost:3001";

export const getAllTopics = async (inputValue: string) => {
  let options = [];

  try {
    const response = await fetch(
      `${SUMMON_API_BASE}/topics?query=${inputValue}`
    );
    if (response.ok) {
      const topics = (await response.json()) as string[];
      options = topics?.map((topic) => ({ label: topic, value: topic }));
    }
  } catch (error) {
    console.log("error while fetching topics");
  }

  return options;
};

export const getAllTags = async (inputValue: string) => {
  let options = [];

  try {
    const response = await fetch(`${SUMMON_API_BASE}/tags?query=${inputValue}`);
    if (response.ok) {
      const tags = (await response.json()) as string[];
      options = tags?.map((tag) => ({ label: tag, value: tag }));
    }
  } catch (error) {
    console.log("error while fetching tags");
  }

  return options;
};

export const saveLink = async (link: LinkPayload) => {
  let result = <APIResult>{};
  try {
    const response = await axios.post(`${SUMMON_API_BASE}/links}`, link);
    response.status >= 200 && response.status <= 209
      ? (result.successMessage = "Link saved successfully.")
      : (result.errorMessage = "Link could not saved due to an error.");
  } catch (error) {
    result.errorMessage = "Failed to connect to the Summon service.";
  }
  return result;
};

export const saveSession = async (session: SessionPayload) => {
  let result = <APIResult>{};
  try {
    const response = await axios.post(`${SUMMON_API_BASE}/sessions}`, session);
    response.status >= 200 && response.status <= 209
      ? (result.successMessage = response.data)
      : (result.errorMessage = response.data);
  } catch (error) {
    result.errorMessage = "Failed to connect to the Summon service.";
  }
  return result;
};
