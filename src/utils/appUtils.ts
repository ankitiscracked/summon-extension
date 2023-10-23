import { sendToBackground } from "@plasmohq/messaging";

export const getAllStreamOptions = async (inputValue: string) => {
  const resp = await sendToBackground({
    name: "fetchAllStreamOptions",
    body: { query: inputValue }
  });

  return resp;
};
