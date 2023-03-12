import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";

import { LinkFormData, linkFormSchema, Tab } from "~types";

import { getAllTags, getAllTopics, saveLink } from "../api";
import { zodResolver } from "@hookform/resolvers/zod";
import { getLinkPayload } from "~utils/sessionUtils";
import LoadingSpinner from "./LoadingSpinner";
import { useFirebase } from "~utils/hooks";

export default function LinkForm() {
  const [currentTab, setCurrentTab] = useState({} as Tab);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSavingLink, setIsSavingLink] = useState(false);
  const { user } = useFirebase();

  const { control, handleSubmit } = useForm<LinkFormData>({
    resolver: zodResolver(linkFormSchema)
  });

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

  const submitLink = handleSubmit(async (data) => {
    setIsSavingLink(true);
    const payload = await getLinkPayload(currentTab, data);
    console.log("link payload: ", payload);
    const result = await saveLink(payload, user);
    if (result.successMessage) {
      setErrorMessage("");
      setSuccessMessage(result.successMessage);
    } else {
      setSuccessMessage("");
      setErrorMessage(result.errorMessage);
    }
    setIsSavingLink(false);
  });

  return (
    <>
      <form className="mt-4 flex flex-col space-y-4" onSubmit={submitLink}>
        <p className="text-sm font-bold text-gray-600">Save the current link</p>
        {currentTab && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-600">
              {currentTab.title}
            </p>
            <p className="w-32 font-mono text-xs">{currentTab.url}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2">
          <Controller
            name="linkTopic"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                {...field}
                loadOptions={topicLoadOptions}
                placeholder="Enter topic"
                className="flex-1"
                name="topic"
              />
            )}
          />

          <Controller
            name="linkTags"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                {...field}
                placeholder="Enter tags"
                loadOptions={tagLoadOptions}
                className="flex-1"
                name="tag"
                isMulti
              />
            )}
          />
        </div>
        <div className="flex space-x-2 items-center">
          <button
            disabled={!!successMessage}
            type="submit"
            className="w-16 rounded-sm border border-gray-500 py-1
          outline-none focus:ring-1 focus:ring-blue-400 focus:ring-offset-2">
            Submit
          </button>
          {isSavingLink && <LoadingSpinner />}
        </div>
      </form>

      <div className="mt-4">
        {successMessage && (
          <p className="text-sm font-semibold text-green-400">
            ✅ {successMessage}
          </p>
        )}
        {errorMessage && (
          <p className="text-sm font-semibold text-red-400">
            ❌ {errorMessage}
          </p>
        )}
      </div>
    </>
  );
}
