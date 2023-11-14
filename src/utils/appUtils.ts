import { sendToBackground } from "@plasmohq/messaging";

export const getAllStreamOptions = async (inputValue: string) => {
  const options = await sendToBackground({
    name: "fetchAllStreamOptions",
    body: { query: inputValue }
  });

  return options;
};
