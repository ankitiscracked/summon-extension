import {
  GoogleAuthProvider,
  User,
  onAuthStateChanged,
  signInWithCredential
} from "firebase/auth";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";
import { useEffect, useRef, useState } from "react";
import Select from "react-select";

import { sendToBackground } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~firebase";
import { getEndCoordinates, useFirebase, useTextSelection } from "~utils/hooks";

export const config: PlasmoCSConfig = {
  matches: ["https://*/*"],
  all_frames: false
};

export const getStyle: PlasmoGetStyle = () => {
  const style = document.createElement("style");
  style.textContent = `
      .text-selection {
        display: flex;
        position: fixed;
        flex-direction: column; 
        justify-content: flex-end;
        align-items: center;
        width: 400px;
        overflow-wrap: break-word;
        background-color: white;
        color: black
      }
    `;
  return style;
};

const CustomButton = () => {
  const divRef = useRef(null);
  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" }
  ];

  async function submitSnippet() {
    const payload = {
      id: "oq6AI79CayHb9cTNoI82",
      note: selection.toString(),
      sourceUrl: window.location.href

    };

    await sendToBackground({
      name: "saveSnippet",
      body: payload
    });
  }

  const selection = useTextSelection();
  console.log(selection);

  useEffect(() => {
    if (selection && selection.rangeCount > 0) {
      const endCoordinates = getEndCoordinates(selection);
      console.log(endCoordinates);
      if (divRef.current) {
        divRef.current.style.left = "1000px";
        divRef.current.style.top = "300px";
      }
    }
  });

  return (
    <div className="text-selection" ref={divRef}>
      <p className="text-xl">
        {selection?.toString() ?? "No text is selected"}
      </p>
      {/* <Select options={options} /> */}
      <button onClick={submitSnippet}>Submit</button>
    </div>
  );
};

export default CustomButton;
