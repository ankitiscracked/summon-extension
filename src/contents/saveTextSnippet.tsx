import styleText from "data-text:~/style.css";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";
import { useRef, useState } from "react";

import { sendToBackground } from "@plasmohq/messaging";

import LoadingSpinner from "~components/LoadingSpinner";
import StreamSelector from "~components/StreamSelector";
import SubmitFeedback from "~components/SubmitFeedback";
import type { SaveStreamPayload, Snippet, UpdateStreamPayload } from "~types";
import { useTextSelection } from "~utils/hooks";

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
  const divRef = useRef(null);
  const [selection, setSelection] = useState<string>(null);
  useTextSelection(divRef, setSelection, clearStatusMessages);

  const [streamId, setStreamId] = useState<string>(null);
  const [streamTitle, setStreamTitle] = useState<string>(null);
  const [note, setNote] = useState<string>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  function clearStatusMessages() {
    setSuccessMessage(null);
    setErrorMessage(null);
  }

  async function saveTextSnippet() {
    setIsSaving(true);
    clearStatusMessages();

    const snippetPayload: Snippet = {
      chunks: selection
        ?.toString()
        .split("\n")
        .filter((chunk) => chunk.length !== 0),
      note: {
        chunks: note
          ?.toString()
          .split("\n")
          .filter((chunk) => chunk.length !== 0)
      },
      sourceUrl: window.location.href
    };

    const payload: SaveStreamPayload | UpdateStreamPayload = streamId
      ? {
          streamId: streamId,
          snippet: snippetPayload,
          op: "PUT"
        }
      : {
          title: streamTitle,
          snippet: snippetPayload,
          op: "POST"
        };

    const response: { status: "SUCCESS" | "FAILED" } = await sendToBackground({
      name: "saveItemToStream",
      body: payload
    });

    setIsSaving(false);
    if (response.status === "SUCCESS")
      setSuccessMessage("Snippet has been saved to stream");
    else setErrorMessage("Snippet couldn't be saved to stream");
  }

  return (
    <>
      {selection && (
        <div
          className="fixed right-0 flex w-[400px] flex-col items-center justify-end space-y-2 break-words rounded-md border border-gray-300 bg-white p-4 font-sans shadow-sm"
          ref={divRef}>
          <div className="flex w-full justify-between">
            <span className="block text-xl font-bold">Save to stream</span>
            <span
              onClick={() => {
                setSelection(null);
                clearStatusMessages();
              }}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-gray-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="h-5 w-5">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </span>
          </div>

          <div className="flex h-[200px] w-full flex-col space-y-4 overflow-auto overscroll-contain rounded-md bg-gray-100 p-2">
            {selection
              ?.toString()
              .split("\n")
              .filter((text) => text.length > 0)
              .map((text, i) => (
                <p key={i} className="text-xs">
                  {text}
                </p>
              ))}
          </div>

          <StreamSelector
            setStreamId={setStreamId}
            setStreamTitle={setStreamTitle}
          />

          <textarea
            placeholder="Add a note"
            className="w-full rounded-sm border border-gray-400 p-2 text-sm outline-none focus:border-2 focus:border-gray-500"
            onChange={(e) => {
              setNote(e.target.value);
            }}></textarea>

          <div className="mt-8 flex items-center space-x-4">
            <button
              disabled={
                isSaving || !(streamId || streamTitle) || successMessage
              }
              onClick={saveTextSnippet}
              className="w-24 rounded-full bg-amber-800 px-2 py-1 text-sm text-white disabled:opacity-25">
              {isSaving ? "Saving..." : "Save"}
            </button>
            {isSaving && <LoadingSpinner />}
          </div>

          <SubmitFeedback
            successMessage={successMessage}
            errorMessage={errorMessage}
          />
        </div>
      )}
    </>
  );
}
