import AsyncCreatableSelect from "react-select/async-creatable";
import { Controller } from "react-hook-form";

import { getAllTags } from "../api";

export default function SessionDetails({ register, control }) {
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue);

  return (
    <>
      <div className="flex space-x-4">
        <input
          {...register("sessionName")}
          type="text"
          placeholder="Enter session name"
          className="flex-1 rounded-sm border border-gray-500 px-2 py-1
          outline-none focus:border-2 focus:border-blue-500"
        />
        <Controller
          name="sessionTag"
          control={control}
          render={({ field }) => (
            <AsyncCreatableSelect
              {...field}
              placeholder="Enter tag"
              loadOptions={tagLoadOptions}
              className="flex-1"
              name="tag"
            />
          )}
        />
      </div>
      <textarea
        {...register("sessionNote")}
        placeholder="Add a note"
        className="rounded-sm border border-gray-500 p-2
        outline-none focus:border-2 focus:border-blue-500"></textarea>
    </>
  );
}
