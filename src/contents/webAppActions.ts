import type { PlasmoCSConfig } from "plasmo";

console.log("running on summon web app");
export const config: PlasmoCSConfig = {
  matches: ["$PLASMO_PUBLIC_SUMMON_WEB_APP_BASE/*"],
  run_at: "document_start"
};

window.addEventListener("message", (event) => {
  if (event.source !== window) return;

  if (event.data.type === "SUMMON_MESSAGE") {
    chrome.runtime.sendMessage(event.data.payload).then((response) => {
      let extensionResponse = {
        type: "SUMMON_RESPONSE",
        status: response.status
      };

      window.postMessage(extensionResponse, "*");
    });
  }
});
