import axios from "axios";
import type { User } from "firebase/auth";
import type {
  APIResult,
  ExistingOption,
  OptionItemType,
  NewOption
} from "~types/commonTypes";
import type { LinkPayload } from "~types/linkTypes";
import type { SessionPayload } from "~types/sessionTypes";
export const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

export const getAllItemOptions = async (
  query: string,
  itemType: OptionItemType,
  user: User
) => {
  let options: ExistingOption[] = [];

  const apiPath = getItemApiPath(itemType);
  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/${apiPath}?query=${query}`,

    );
    options = response.data;
  } catch (error) {
    console.log(`Failed to fetch all ${itemType} options`);
  }

  return options;
};

function getItemApiPath(itemType: OptionItemType) {
  let path: string;
  switch (itemType) {
    case "TOPIC":
      path = "topics";
      break;
    case "TAG":
      path = "tags";
      break;
    case "LINKMIX":
      path = "linkmixes/options";
      break;
    case "STREAM":
      path = "streams/options";
      break;
    default:
      throw new Error("");
  }
  return path;
}

export const getAllTopicOptions = async (input: string, user: User) => {
  let options: NewOption[] = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/topics?query=${input}`,

    );
    const topics = response.data as string[];
    options = topics?.map((topic) => ({ label: topic, value: topic }));
  } catch (error) {
    console.log("Failed to fetch all topic options");
  }

  return options;
};

export const getAllTagOptions = async (inputValue: string, user: User) => {
  let options: NewOption[] = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/tags?query=${inputValue}`,

    );
    const tags = response.data as string[];
    options = tags?.map((tag) => ({ label: tag, value: tag }));
  } catch (error) {
    console.log("Failed to fetch all tag options");
  }

  return options;
};

export const getAllLinkMixOption = async (inputValue: string, user: User) => {
  let options: ExistingOption[] = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/linkMixes?query=${inputValue}`,

    );
    options = response.data;
  } catch (error) {
    console.log("Failed to fetch all link mix options");
  }

  return options;
};

export const getAllStreamOptions = async (inputValue: string, user: User) => {
  let options: ExistingOption[] = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/streams?query=${inputValue}`,

    );
    options = response.data;
  } catch (error) {
    console.log("Failed to fetch all stream options");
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
