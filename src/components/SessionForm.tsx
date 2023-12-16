import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { saveSession } from "~utils/apiUtils";
import { useFirebase } from "~utils/hooks";
import { getSessionPayload } from "~utils/sessionUtils";

import LinkBundles from "./LinkBundles";
import SessionDetails from "./SessionDetails";
import SubmitButton from "./SubmitButton";
import SubmitFeedback from "./SubmitFeedback";
import TabGroups from "./TabGroups";
import { sessionFormSchema, type SessionFormData } from "~types/sessionTypes";

export default function SessionForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSessionSaving, setIsSessionSaving] = useState(false);
  const { user } = useFirebase();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<SessionFormData>({ resolver: zodResolver(sessionFormSchema) });

  const submitSession = handleSubmit(async (data) => {
    setIsSessionSaving(true);
    const payload = await getSessionPayload(data);
    const result = await saveSession(payload, user);
    if (result.successMessage) {
      setErrorMessage("");
      setSuccessMessage(result.successMessage);
    } else {
      setSuccessMessage("");
      setErrorMessage(result.errorMessage);
    }
    setIsSessionSaving(false);
  });

  return (
    <div>
      <form className="mt-4 flex flex-col space-y-4" onSubmit={submitSession}>
        <p className="text-sm font-semibold text-gray-700">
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
          <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
            {errors.saveMiscLinks.message}
          </p>
        )}

        <SessionDetails register={register} control={control} errors={errors} />
        <SubmitButton isFormValid={isValid} isSaving={isSessionSaving} />
      </form>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </div>
  );
}
