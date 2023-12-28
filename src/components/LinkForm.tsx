import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";

import { useFirebase } from "~utils/hooks";
import { createLinkPayload } from "~utils/sessionUtils";

import { components } from "react-select";
import type { Tab } from "~types/commonTypes";
import {
  LinkFormSchema,
  type LinkFormData,
  type UpdateLinkMixPayload
} from "~types/linkTypes";
import {
  SUMMON_API_BASE,
  getAllItemOptions,
  saveLink
} from "../utils/apiUtils";
import SubmitButton from "./SubmitButton";
import SubmitFeedback from "./SubmitFeedback";

const CustomDropdownIndicator = (props) => {
  return (
    <div className="hidden">
      <components.DropdownIndicator {...props} />
    </div>
  );
};

export default function LinkForm() {
  const [currentTab, setCurrentTab] = useState({} as Tab);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useFirebase();

  const { control, handleSubmit, register, formState, watch } =
    useForm<LinkFormData>({
      resolver: zodResolver(LinkFormSchema)
    });

  const topicLoadOptions = (inputValue: string) =>
    getAllItemOptions(inputValue, "TOPIC", user);
  const tagLoadOptions = (inputValue: string) =>
    getAllItemOptions(inputValue, "TAG", user);
  const linkMixLoadOptions = (inputValue: string) =>
    getAllItemOptions(inputValue, "LINKMIX", user);
  const streamLoadOptions = (inputValue: string) =>
    getAllItemOptions(inputValue, "STREAM", user);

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
    clearMessages();

    try {
      if (data.stream) {
        await addLinkToStream(data);
      }
      if (data.linkMix) {
        await addLinkToLinkMix(data);
      } else {
        const payload = await createLinkPayload(currentTab, data);
        await saveLink(payload, user);
      }
      setSuccessMessage("Link has been saved 🫡");
    } catch (error) {
      setErrorMessage(
        "Failed to save the link 🤔. Please contact ext.summon@gmail.com."
      );
    } finally {
      setIsSaving(false);
    }
  });

  async function addLinkToStream(formData: LinkFormData) {
    if (formData.stream.id) {
      const payload = {
        link: await createLinkPayload(currentTab, formData)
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
        link: await createLinkPayload(currentTab, formData)
      };
      await axios.post(`${SUMMON_API_BASE}/streams`, payload, {

      });
    }
  }

  async function addLinkToLinkMix(formData: LinkFormData) {
    if (formData.linkMix.id) {
      const payload: UpdateLinkMixPayload = {
        link: await createLinkPayload(currentTab, formData)
      };

      await axios.put(
        `${SUMMON_API_BASE}/linkmixes/${formData.linkMix.id}`,
        payload,
        {

        }
      );
    } else {
      const payload = {
        title: formData.linkMix.value,
        link: await createLinkPayload(currentTab, formData)
      };
      await axios.post(`${SUMMON_API_BASE}/linkmixes`, payload, {

      });
    }
  }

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
            name="topic"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                isDisabled={
                  Boolean(watch("stream")) || Boolean(watch("linkMix"))
                }
                {...field}
                loadOptions={topicLoadOptions}
                placeholder="Add topic"
                className="flex-1"
                name="topic"
                isClearable
                classNames={{
                  indicatorSeparator: () => "invisible"
                }}
                components={{ DropdownIndicator: CustomDropdownIndicator }}
              />
            )}
          />

          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                isDisabled={
                  Boolean(watch("stream")) || Boolean(watch("linkMix"))
                }
                {...field}
                placeholder="Add tags"
                loadOptions={tagLoadOptions}
                className="flex-1"
                name="tag"
                isMulti
                isClearable
                classNames={{
                  indicatorSeparator: () => "invisible"
                }}
                components={{ DropdownIndicator: CustomDropdownIndicator }}
              />
            )}
          />

          <Controller
            name="linkMix"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                isDisabled={Boolean(watch("stream"))}
                {...field}
                placeholder="Mix with"
                loadOptions={linkMixLoadOptions}
                className="flex-1"
                name="linkMix"
                isClearable
                classNames={{
                  indicatorSeparator: () => "invisible"
                }}
                components={{ DropdownIndicator: CustomDropdownIndicator }}
              />
            )}
          />

          <Controller
            name="stream"
            control={control}
            render={({ field }) => (
              <AsyncCreatableSelect
                isDisabled={Boolean(watch("linkMix"))}
                {...field}
                placeholder="Add to stream"
                loadOptions={streamLoadOptions}
                className="flex-1"
                name="stream"
                isClearable
                backspaceRemovesValue
                classNames={{
                  indicatorSeparator: () => "invisible"
                }}
                components={{ DropdownIndicator: CustomDropdownIndicator }}
              />
            )}
          />
        </div>
        <textarea
          {...register("note")}
          placeholder="Add a note"
          className="rounded-md border border-gray-400 p-2
        outline-none focus:border-2 focus:border-gray-500"></textarea>

        <SubmitButton isFormValid={formState.isValid} isSaving={isSaving} />
      </form>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </>
  );

  function clearMessages() {
    setSuccessMessage(null);
    setErrorMessage(null);
  }
}
