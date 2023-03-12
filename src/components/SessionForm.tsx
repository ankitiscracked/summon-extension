import { useState } from "react";
import { useForm } from "react-hook-form";
import { SessionFormData, sessionFormSchema } from "~types";
import { getSessionPayload } from "~utils/sessionUtils";
import LinkBundles from "./LinkBundles";
import SessionDetails from "./SessionDetails";
import TabGroups from "./TabGroups";
import { zodResolver } from "@hookform/resolvers/zod";
import { saveSession } from "~api";
import { useFirebase } from "~utils/hooks";
import LoadingSpinner from "./LoadingSpinner";

export default function SessionForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSessionSaving, setIsSessionSaving] = useState(false);
  const { user } = useFirebase();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<SessionFormData>({ resolver: zodResolver(sessionFormSchema) });

  const submitSession = handleSubmit(async (data) => {
    setIsSessionSaving(true);
    const payload = await getSessionPayload(data);
    const result = await saveSession(payload.user);
    if (result.successMessage) {
      setErrorMessage("");
      setSuccessMessage(result.successMessage);
    } else {
      setSuccessMessage("");
      setErrorMessage(result.errorMessage);
    }
    setIsSessionSaving(false);
  });

  console.log("validation errors: ", errors);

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
        {errors.saveMiscLinks && (
          <p className="font-semibold text-red-500">
            {errors.saveMiscLinks.message}
          </p>
        )}

        <SessionDetails register={register} control={control} errors={errors} />
        <div className="flex space-x-2">
          <button
            disabled={!!successMessage}
            type="submit"
            className="w-16 rounded-sm border border-gray-500 py-1
      outline-none focus:ring-1 focus:ring-blue-400 focus:ring-offset-2">
            Submit
          </button>
          {isSessionSaving && <LoadingSpinner />}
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
    </div>
  );
}
