import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";

import { type LinkFormData, LinkFormSchema, type Tab } from "~types";
import { useFirebase } from "~utils/hooks";
import { getLinkPayload } from "~utils/sessionUtils";

import {
  SUMMON_API_BASE,
  getAllLinkMixes,
  getAllStreams,
  getAllTags,
  getAllTopics,
  saveLink
} from "../api";
import SubmitButton from "./SubmitButton";
import SubmitFeedback from "./SubmitFeedback";

export default function LinkForm() {
  const [currentTab, setCurrentTab] = useState({} as Tab);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useFirebase();

  const { control, handleSubmit, register } = useForm<LinkFormData>({
    resolver: zodResolver(LinkFormSchema)
  });

  const topicLoadOptions = (inputValue: string) =>
    getAllTopics(inputValue, user);
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue, user);
  const linkMixLoadOptions = (inputValue: string) =>
    getAllLinkMixes(inputValue, user);
  const streamLoadOptions = (inputValue: string) =>
    getAllStreams(inputValue, user);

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

  const submitLink = handleSubmit(async (data: LinkFormData) => {
    setIsSaving(true);

    try {
      if (data.stream) {
        await addLinkToStream(data);
      } else {
        const payload = await getLinkPayload(currentTab, data);
        await saveLink(payload, user);
      }
      setSuccessMessage("Link saved successfully.");
    } catch (error) {
      setErrorMessage("Link could not be saved due to an error.");
    } finally {
      setIsSaving(false);
    }
  });

  return (
    <>
      <form className="mt-4 flex flex-col space-y-4" onSubmit={submitLink}>
        <p className="text-sm font-semibold text-gray-700">
          Save the current link
        </p>
        {currentTab && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-600">
              {currentTab.title}
            </p>
            <p className="w-32 text-xs text-gray-600">{currentTab.url}</p>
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
                placeholder="Add topic"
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
                placeholder="Add tags"
                loadOptions={tagLoadOptions}
                className="flex-1"
                name="tag"
                isMulti
              />
            )}
          />

          <Controller
            name="stream"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                {...field}
                placeholder="Choose stream"
                loadOptions={streamLoadOptions}
                className="flex-1"
                name="stream"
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
                name="linkMix"
              />
            )}
          />
        </div>
        <textarea
          {...register("linkNote")}
          placeholder="Add a note"
          className="rounded-md border border-gray-400 p-2
        outline-none focus:border-2 focus:border-gray-500"></textarea>
        <SubmitButton successMessage={successMessage} isSaving={isSaving} />
      </form>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </>
  );

  async function addLinkToStream(formData: LinkFormData) {
    if (formData.stream.id) {
      const payload = {
        link: await getLinkPayload(currentTab, formData)
      };

      await axios.put(
        `${SUMMON_API_BASE}/streams/${formData.stream.id}`,
        payload,
        {

        }
      );
    } else {
      const payload = {
        title: formData.stream.value,
        link: await getLinkPayload(currentTab, formData)
      };
      await axios.post(`${SUMMON_API_BASE}/streams`, payload, {

      });
    }
  }
}
