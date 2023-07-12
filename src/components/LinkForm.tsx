import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";

import { LinkFormData, LinkFormSchema, Tab } from "~types";
import { useFirebase } from "~utils/hooks";
import { getLinkPayload } from "~utils/sessionUtils";

import { getAllLinkMixes, getAllTags, getAllTopics, saveLink } from "../api";
import SubmitButton from "./SubmitButton";
import SubmitFeedback from "./SubmitFeedback";

export default function LinkForm() {
  const [currentTab, setCurrentTab] = useState({} as Tab);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useFirebase();

  const { control, handleSubmit } = useForm<LinkFormData>({
    resolver: zodResolver(LinkFormSchema)
  });

  const topicLoadOptions = (inputValue: string) =>
    getAllTopics(inputValue, user);
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue, user);
  const linkMixLoadOptions = (inputValue: string) =>
    getAllLinkMixes(inputValue, user);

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
    setIsSaving(true);
    const payload = await getLinkPayload(currentTab, data);
    const result = await saveLink(payload, user);
    if (result.successMessage) {
      setErrorMessage("");
      setSuccessMessage(result.successMessage);
    } else {
      setSuccessMessage("");
      setErrorMessage(result.errorMessage);
    }
    setIsSaving(false);
  });

  return (
    <>
      <form
        className="mt-4 flex flex-col space-y-4 font-sans"
        onSubmit={submitLink}>
        <p className="text-sm font-bold text-gray-700">Save the current link</p>
        {currentTab && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-600">
              {currentTab.title}
            </p>
            <p className="w-32 text-gray-600 text-xs">{currentTab.url}</p>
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

          <Controller
            name="linkMix"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                {...field}
                placeholder="Mix with..."
                loadOptions={linkMixLoadOptions}
                className="flex-1"
                name="tag"
              />
            )}
          />
        </div>
        <SubmitButton successMessage={successMessage} isSaving={isSaving} />
      </form>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </>
  );
}
