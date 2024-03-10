import styleText from "data-text:~/style.css";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";
import { useEffect } from "react";

import { useStorage } from "@plasmohq/storage/hook";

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
  const [selectedText, setSelectedText] = useStorage("currentSelection");

  useEffect(() => {
    const handleSelectionChange = async () => {
      const selection = window.getSelection();
      const text = selection.toString();
      setSelectedText(text);
    };

    document.addEventListener("selectionchange", handleSelectionChange);

    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, []);
  return <></>;
}
