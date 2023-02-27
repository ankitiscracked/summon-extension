import { useEffect, useState } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";

import type { Tab } from "~types";

import { getAllTags, getAllTopics } from "../api";

export default function LinkForm() {
  const [currentTab, setCurrentTab] = useState({} as Tab);
  const [isSavingLink, setIsSavingLink] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const topicLoadOptions = (inputValue: string) => getAllTopics(inputValue);
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue);

  useEffect(() => {
    async function getCurrentTab() {
      const [tab] = await chrome.tabs.query({
        active: true,
        lastFocusedWindow: true
      });
      if (tab) {
        setCurrentTab(tab);
      }
    }

    getCurrentTab();
  }, []);

  function saveLink(event) {
    event.preventDefault();

    const link = {
      title: currentTab.title,
      url: currentTab.url,
      topic: event.target.topic.value,
      tag: event.target.tag.value,
      openCount: 0,
      createdOn: Date.now(),
      lastOpenedOn: Date.now()
    };

    try {
      setIsSavingLink(true);
      saveLink(link);
      setIsSavingLink(false);
      setSuccessMessage("link saved successfully");
    } catch (error) {
      console.log("error while saving link");
      setIsSavingLink(false);
      setErrorMessage("error while saving link");
    }
  }

  return (
    <>
      <form className="mt-4 flex flex-col space-y-4" onSubmit={saveLink}>
        <p className="text-sm font-bold text-gray-600">Save the current link</p>
        {currentTab && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-600">
              {currentTab.title}
            </p>
            <p className="w-32 font-mono text-xs">{currentTab.url}</p>
          </div>
        )}
        <div className="flex space-x-4">
          {/* <input
          type="text"
          placeholder="Enter topic"
          className="rounded-sm border border-gray-500 px-2 py-1
          outline-none focus:border-2 focus:border-blue-500"
        /> */}
          <AsyncCreatableSelect
            loadOptions={topicLoadOptions}
            placeholder="Enter topic"
            className="flex-1"
            name="topic"
          />
          <AsyncCreatableSelect
            placeholder="Enter tag"
            loadOptions={tagLoadOptions}
            className="flex-1"
            name="tag"
          />
        </div>
        <button
          type="submit"
          className="w-16 rounded-sm border border-gray-500 py-1
      outline-none focus:ring-1 focus:ring-blue-400 focus:ring-offset-2">
          {isSavingLink ? "Saving Link..." : "Submit"}
        </button>
      </form>

      {errorMessage && (
        <p className="p-2 text-sm font-semibold text-red-500">{errorMessage}</p>
      )}
      {successMessage && (
        <p className="p-2 text-sm font-semibold text-green-500">
          {successMessage}
        </p>
      )}
    </>
  );
}
