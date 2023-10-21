import styleText from "data-text:~/style.css";
import type { PlasmoCSConfig, PlasmoGetStyle } from "plasmo";
import { useEffect, useRef, useState } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";

import { sendToBackground } from "@plasmohq/messaging";

import LoadingSpinner from "~components/LoadingSpinner";
import type {
  Link,
  LinkPayload,
  SaveStreamPayload,
  UpdateStreamPayload
} from "~types";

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
  const [streamId, setStreamId] = useState(null);
  const [note, setNote] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const divRef = useRef(null);

  const getAllStreams = async (inputValue: string) => {
    const resp = await sendToBackground({
      name: "fetchStreamOptions",
      body: { query: inputValue }
    });

    return resp;
  };

  const streamLoadOptions = (inputValue: string) => getAllStreams(inputValue);

  async function saveImage() {
    setIsSaving(true);

    const link: LinkPayload = { url: imageUrl, mediaType: "IMAGE" };
    if (note) link.note = note;

    const payload: SaveStreamPayload | UpdateStreamPayload = streamId
      ? {
          streamId: streamId,
          link: link,
          op: "UPDATE"
        }
      : {
          title: "",
          link: link,
          op: "SAVE"
        };

    try {
      await sendToBackground({ name: "saveImageToStream", body: payload });
    } catch (error) {
      console.log("Failed to save image to the stream", error);
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    chrome.runtime.onMessage.addListener((message, sender) => {
      setImageUrl(message.imageUrl);
    });
  }, []);

  useEffect(() => {
    if (divRef.current) {
      divRef.current.style.right = "0px";
    }
  });

  return (
    <>
      {imageUrl && (
        <div
          className="flex flex-col fixed justify-end items-center w-[400px] break-words bg-white shadow-sm p-4 rounded-md border border-gray-300 space-y-2 font-sans"
          ref={divRef}>
          <div className="flex justify-between w-full">
            <span className="block font-bold text-xl">Save to stream</span>
            <span
              onClick={() => setImageUrl(null)}
              className="cursor-pointer hover:bg-gray-200 rounded-full w-6 h-6 flex justify-center items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-5 h-5 font-semibold">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </span>
          </div>

          <div className="h-[200px] overflow-auto overscroll-contain w-full rounded-md">
            <img
              src={imageUrl}
              placeholder="Selected image"
              className="mt-2 rounded-md"
            />
          </div>

          <AsyncCreatableSelect
            aria-live="off"
            className="w-full border rounded-sm border-gray-300 items-center mt-4"
            placeholder="Search stream..."
            loadOptions={streamLoadOptions}
            name="stream"
            onChange={(value) => {
              const val = value as any;
              setStreamId(val.id);
            }}
            classNames={{
              control: () => "flex w-full justify-between divide-x",
              valueContainer: () =>
                "flex-1 flex items-center p-2 text-sm text-gray-700",
              indicatorsContainer: () => "flex items-center w-8 justify-center",
              option: (state) =>
                `text-sm p-2 rounded-sm ${
                  state.isFocused ? "bg-amber-800 text-white" : "text-gray-700"
                }`,
              noOptionsMessage: () => "text-sm text-gray-700 p-2",
              loadingMessage: () => "text-sm italic text-gray-500 p-2",
              placeholder: () => "text-gray-500"
            }}
          />

          <textarea
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note"
            className="rounded-sm border border-gray-400 p-2 outline-none focus:border-2 focus:border-gray-500 w-full text-sm"></textarea>

          <div className="flex items-center space-x-4 mt-8">
            <button
              onClick={saveImage}
              className="px-2 py-1 w-24 text-sm bg-amber-800 text-white rounded-full">
              {isSaving ? "Saving..." : "Save"}
            </button>
            {isSaving && <LoadingSpinner />}
          </div>
        </div>
      )}
    </>
  );
}
