import { Cross2Icon } from "@radix-ui/react-icons";
import type { SetStateAction } from "react";
import { useState, type Dispatch } from "react";
import { components } from "react-select";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreamOptions } from "~utils/streamUtils";

const CustomClearIndicator = ({
  setValue,
  setStreamId,
  setStreamTitle,
  clearProps
}: {
  setValue: Dispatch<SetStateAction<{ label: string; value: string }>>;
  setStreamId: Dispatch<SetStateAction<string>>;
  setStreamTitle: Dispatch<SetStateAction<string>>;
  clearProps: any;
}) => {
  return (
    <components.ClearIndicator {...clearProps}>
      <button
        className="flex items-center justify-center p-1 hover:rounded-full hover:bg-gray-200"
        onClick={(e) => {
          setValue(null);
          setStreamId(null);
          setStreamTitle(null);
          e.stopPropagation();
        }}>
        <Cross2Icon />
      </button>
    </components.ClearIndicator>
  );
};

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
      className="mt-8 w-full items-center rounded-sm"
      placeholder="Search stream"
      loadOptions={(query) => getAllStreamOptions(query)}
      isClearable={true}
      backspaceRemovesValue={true}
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
          "flex w-full justify-between border border-gray-200 rounded-sm",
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
        dropdownIndicator: () => "hidden"
      }}
      components={{
        ClearIndicator: (clearProps) => (
          <CustomClearIndicator
            setValue={setValue}
            setStreamId={setStreamId}
            setStreamTitle={setStreamTitle}
            clearProps={clearProps}
          />
        )
      }}
    />
  );
}
