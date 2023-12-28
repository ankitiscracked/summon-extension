import styleText from "data-text:~/style.css";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";
import { useEffect, useRef, useState } from "react";

import { sendToBackground } from "@plasmohq/messaging";

import LoadingSpinner from "~components/LoadingSpinner";
import StreamSelector from "~components/StreamOption";
import SubmitFeedback from "~components/SubmitFeedback";
import type {
  Image,
  SaveStreamPayload,
  UpdateStreamPayload
} from "~types/streamTypes";
import { Cross2Icon } from "@radix-ui/react-icons";

export const config: PlasmoCSConfig = {
  matches: ["https://*/*"],
  all_frames: false
};

export const getStyle: PlasmoGetStyle = () => {
  const style = document.createElement("style");
  style.textContent = styleText;
  return style;
};

export default function SaveImage() {
  const [imageUrl, setImageUrl] = useState(null);
  const [sourceUrl, setSourceUrl] = useState(null);
  const [streamId, setStreamId] = useState(null);
  const [streamTitle, setStreamTitle] = useState(null);
  const [note, setNote] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const widgetRef = useRef(null);

  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  function clearState() {
    setImageUrl(null);
    setSourceUrl(null);
    setStreamId(null);
    setStreamTitle(null);
    setNote(null);
  }

  function clearStatusMessages() {
    setSuccessMessage(null);
    setErrorMessage(null);
  }

  function cleanup() {
    clearState();
    clearStatusMessages();
  }

  async function saveImage() {
    setIsSaving(true);
    clearStatusMessages();

    const imagePayload: Image = {
      url: imageUrl,
      sourceUrl: sourceUrl,
      note: {
        chunks: note
          .toString()
          .split("\n")
          .filter((chunk) => chunk.length !== 0)
      }
    };

    const payload: SaveStreamPayload | UpdateStreamPayload = streamId
      ? {
          streamId: streamId,
          image: imagePayload,
          op: "PUT"
        }
      : {
          title: streamTitle,
          image: imagePayload,
          op: "POST"
        };

    const response: { status: "SUCCESS" | "FAILED" } = await sendToBackground({
      name: "saveItemToStream",
      body: payload
    });
    setIsSaving(false);

    if (response.status === "SUCCESS")
      setSuccessMessage("Image has been saved to stream");
    else setErrorMessage("Image couldn't be saved to stream");
  }

  useEffect(() => {
    chrome.runtime.onMessage.addListener((message, sender) => {
      setImageUrl(message.imageUrl);
      setSourceUrl(message.sourceUrl);
    });

    const handleClickOutside = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (widgetRef.current && target.nodeName !== "PLASMO-CSUI") {
        cleanup();
      }
    };

    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  return (
    <>
      {imageUrl && (
        <div
          className="fixed right-0 flex w-[400px] flex-col items-center justify-end space-y-2 break-words rounded-md border border-gray-300 bg-white p-4 font-sans shadow-sm"
          ref={widgetRef}>
          <div className="flex w-full justify-between">
            <span className="block text-xl font-bold text-gray-800">
              Save to stream
            </span>
            <span
              onClick={() => {
                cleanup();
              }}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-gray-200">
              <Cross2Icon className="h-4 w-4" />
            </span>
          </div>

          <div className="h-[200px] w-full overflow-auto overscroll-contain rounded-md">
            <img
              src={imageUrl}
              placeholder="Selected image"
              className="mt-2 rounded-md"
            />
          </div>

          <StreamSelector
            setStreamId={setStreamId}
            setStreamTitle={setStreamTitle}
          />

          <textarea
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note"
            className="mt-8 w-full rounded-sm border border-gray-200 p-2 text-sm outline-none focus:border-2 focus:border-gray-500"></textarea>

          <div
            className="mt-4 flex items-center space-x-4"
            style={{ marginTop: "1rem" }}>
            <button
              disabled={
                isSaving || !(streamId || streamTitle) || successMessage
              }
              onClick={saveImage}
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
