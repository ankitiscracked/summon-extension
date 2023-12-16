import type { SetStateAction } from "react";
import { useState, type Dispatch } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreamOptions } from "~utils/streamUtils";

export default function StreamOption({
  setStreamId,
  setStreamTitle
}: {
  setStreamId: Dispatch<SetStateAction<string>>;
  setStreamTitle: Dispatch<SetStateAction<string>>;
}) {
  const [value, setValue] = useState<{ label: string; value: string }>(null);
  return (
    <AsyncCreatableSelect
      value={value}
      aria-live="off"
      className="mt-4 w-full items-center rounded-sm"
      placeholder="Search stream"
      loadOptions={(query) => getAllStreamOptions(query)}
      name="stream"
      onChange={(newValue) => {
        const val = newValue as any;
        setStreamId(val.id as string);
        setValue(newValue);
      }}
      onCreateOption={(optionText) => {
        setStreamTitle(optionText);
        setValue({ label: optionText, value: optionText });
      }}
      classNames={{
        control: () =>
          "flex w-full justify-between divide-x border border-gray-200 rounded-sm",
        valueContainer: () =>
          "flex-1 flex items-center p-2 text-sm text-gray-700",
        indicatorsContainer: () => "flex items-center w-8 justify-center",
        option: (state) =>
          `text-sm p-2 rounded-sm ${
            state.isFocused ? "bg-amber-800 text-white" : "text-gray-700"
          }`,
        noOptionsMessage: () =>
          "text-xs text-gray-700 p-2 flex justify-center shadow-sm rounded-sm",
        loadingMessage: () =>
          "text-xs text-gray-500 p-2 shadow-sm rounded-sm flex justify-center",
        placeholder: () => "text-gray-500",
        menu: () => "mt-2 shadow-sm rounded-sm border border-gray-200",
        dropdownIndicator: () => "text-gray-200 focus:text-gray-700"
      }}
    />
  );
}
