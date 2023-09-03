import axios from "axios";
import type { User } from "firebase/auth";
import type { APIResult, LinkMix, LinkPayload, SelectStream, SessionPayload } from "~types";

export const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

export const getAllTopics = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/topics?query=${inputValue}`,

    );
    if (response.status >= 200 && response.status <= 209) {
      const topics = response.data as string[];
      options = topics?.map((topic) => ({ label: topic, value: topic }));
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getAllTags = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/tags?query=${inputValue}`,

    );
    if (response.status >= 200 && response.status <= 209) {
      const tags = response.data as string[];
      options = tags?.map((tag) => ({ label: tag, value: tag }));
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getAllLinkMixes = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/linkMixes?query=${inputValue}`,

    );
    if (response.status >= 200 && response.status <= 209) {
      options = response.data as LinkMix[];
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getAllStreams = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/streams?query=${inputValue}`,

    );
    if (response.status >= 200 && response.status <= 209) {
      options = response.data as SelectStream[];
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const saveLink = async (link: LinkPayload, user: User) => {
    await axios.post(`${SUMMON_API_BASE}/links`, link, {

    });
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
