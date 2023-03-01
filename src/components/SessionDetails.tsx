import AsyncCreatableSelect from "react-select/async-creatable";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister
} from "react-hook-form";

import { getAllTags } from "../api";
import type { SessionFormData } from "~types";

export default function SessionDetails({ register, control, errors }) {
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue);

  return (
    <div className="flex flex-col space-y-2">
      <input
        {...register("sessionTitle")}
        type="text"
        placeholder="Enter session name"
        className="flex-1 rounded-sm border border-gray-500 px-2 py-1
          outline-none focus:border-2 focus:border-blue-500"
      />
      {errors.sessionTitle && (
        <p role="alert" className="font-semibold text-red-500">
          {errors.sessionTitle.message}
        </p>
      )}
      <Controller
        name="sessionTags"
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
      {errors.sessionTags && (
        <p role="alert" className="font-semibold text-red-500">
          {errors.sessionTags.message}
        </p>
      )}
      <textarea
        {...register("sessionNote")}
        placeholder="Add a note"
        className="rounded-sm border border-gray-500 p-2
        outline-none focus:border-2 focus:border-blue-500"></textarea>
    </div>
  );
}
