import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveSession } from "~api";
import type { SessionFormData } from "~types";
import { getSessionPayload } from "~utils/sessionUtils";
import LinkBundles from "./LinkBundles";
import SessionDetails from "./SessionDetails";
import TabGroups from "./TabGroups";

export default function SessionForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { register, control, handleSubmit } = useForm<SessionFormData>();

  const submitSession = handleSubmit(async (data) => {
    const sessionPayload = await getSessionPayload(data);
    const result = await saveSession(sessionPayload);
    result.successMessage
      ? setSuccessMessage(result.successMessage)
      : setErrorMessage(result.errorMessage);
  });

  return (
    <div>
      <form className="mt-4 flex flex-col space-y-4" onSubmit={submitSession}>
        <p className="text-sm font-bold text-gray-600">
          Save the current session
        </p>

        <div className="flex">
          <TabGroups control={control} />
          <LinkBundles control={control} />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" {...register("saveMiscLinks")} />
          <label htmlFor="miscLinksCheckbox">Choose all remaining links</label>
        </div>

        <SessionDetails register={register} control={control} />

        <button
          type="submit"
          className="w-16 rounded-sm border border-gray-500 py-1
      outline-none focus:ring-1 focus:ring-blue-400 focus:ring-offset-2">
          Submit
        </button>
      </form>

      <div>
        {successMessage && (
          <p className="text-sm font-semibold font-green-500">
            {successMessage}
          </p>
        )}
        {errorMessage && (
          <p className="text-sm font-semibold font-red-500">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}
