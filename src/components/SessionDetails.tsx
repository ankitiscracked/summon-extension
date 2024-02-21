import { Controller } from "react-hook-form";
import AsyncCreatableSelect from "react-select/async-creatable";
import { useFirebase } from "~utils/hooks";

import { getAllTagOptions } from "../utils/apiUtils";
import { components } from "react-select";

const CustomDropdownIndicator = (props) => {
  return (
    <div className="hidden">
      <components.DropdownIndicator {...props} />
    </div>
  );
};

export default function SessionDetails({ register, control, errors }) {
  const { user } = useFirebase();

  const tagLoadOptions = (inputValue: string) =>
    getAllTagOptions(inputValue, user);

  return (
    <div className="flex flex-col space-y-2">
      <input
        {...register("sessionTitle")}
        type="text"
        placeholder="Enter session name"
        className="flex-1 rounded-md border border-gray-400 px-2 py-1
          outline-none focus:border-2 focus:border-gray-500"
      />
      {errors.sessionTitle && (
        <p
          role="alert"
          className="rounded-md bg-red-50 p-1 text-xs text-red-500">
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
            classNames={{
              indicatorSeparator: () => "invisible"
            }}
            components={{ DropdownIndicator: CustomDropdownIndicator }}
          />
        )}
      />
      {errors.sessionTags && (
        <p
          role="alert"
          className="rounded-md bg-red-50 p-1 text-xs text-red-500">
          {errors.sessionTags.message}
        </p>
      )}
      <textarea
        {...register("description")}
        placeholder="Add a description"
        className="rounded-md border border-gray-400 p-2
        outline-none focus:border-2 focus:border-gray-500"></textarea>
    </div>
  );
}
