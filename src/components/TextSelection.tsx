import { sendToBackground } from "@plasmohq/messaging";
import { useStorage } from "@plasmohq/storage/hook";
import { Cross2Icon } from "@radix-ui/react-icons";
import { useState } from "react";
import StreamSelector from "~components/StreamOption";
import type {
  SaveStreamPayload,
  Snippet,
  UpdateStreamPayload
} from "~types/streamTypes";
import LoadingSpinner from "./LoadingSpinner";
import SubmitFeedback from "./SubmitFeedback";

export default function TextSelection({ selection }: { selection: string }) {
  const [currentSelection, setCurrentSelection] =
    useStorage("currentSelection");
  const [streamId, setStreamId] = useState<string>(null);
  const [streamTitle, setStreamTitle] = useState<string>(null);
  const [note, setNote] = useState<string>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  function clearState() {
    setCurrentSelection(null);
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
    <div className="flex flex-col items-center justify-end space-y-2 break-words font-sans">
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

      <div className="mt-2 flex h-[200px] w-full flex-col space-y-4 overflow-auto overscroll-contain rounded-md bg-gray-100 p-2">
        {selection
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

      <div
        className="mt-4 flex items-center space-x-4"
        style={{ marginTop: "1rem" }}>
        <button
          disabled={isSaving || !(streamId || streamTitle) || successMessage}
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
  );
}
