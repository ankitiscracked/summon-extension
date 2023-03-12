import axios from "axios";
import type { User } from "firebase/auth";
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
  } catch (error) {}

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
  } catch (error) {}

  return options;
};

export const saveLink = async (link: LinkPayload, user: User) => {
  let result = <APIResult>{};
  try {
    const response = await axios.post(`${SUMMON_API_BASE}/links`, link, {

    });
    response.status >= 200 && response.status <= 209
      ? (result.successMessage = "Link saved successfully.")
      : (result.errorMessage = "Link could not be saved due to an error.");
  } catch (error) {
    result.errorMessage = "Link could not be saved due to an error.";
  }
  return result;
};

export const saveSession = async (session: SessionPayload, user: User) => {
  let result = <APIResult>{};
  try {
    const response = await axios.post(`${SUMMON_API_BASE}/sess`, session, {

    });
    response.status >= 200 && response.status <= 209
      ? (result.successMessage = "Session saved successfully.")
      : (result.errorMessage = "Session could not be saved due to an error.");
  } catch (error) {
    result.errorMessage = "Session could not be saved due to an error.";
  }
  return result;
};
