import styleText from "data-text:~/style.css";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";

import { useSelectedText } from "~utils/hooks";

export const config: PlasmoCSConfig = {
  matches: ["https://*/*"],
  all_frames: false
};

export const getStyle: PlasmoGetStyle = () => {
  const style = document.createElement("style");
  style.textContent = styleText;
  return style;
};

export default function SaveTextSnippet() {
  useSelectedText();
  return <></>;
}
