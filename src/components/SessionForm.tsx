import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveSession } from "~api";
import { SessionFormData, sessionFormSchema } from "~types";
import { useFirebase } from "~utils/hooks";
import { getSessionPayload } from "~utils/sessionUtils";
import LinkBundles from "./LinkBundles";
import SessionDetails from "./SessionDetails";
import SubmitButton from "./SubmitButton";
import SubmitFeedback from "./SubmitFeedback";
import TabGroups from "./TabGroups";

export default function SessionForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSessionSaving, setIsSessionSaving] = useState(false);
  const { user } = useFirebase();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors }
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
      <form
        className="mt-4 flex flex-col space-y-4 font-sans"
        onSubmit={submitSession}>
        <p className="text-sm font-bold text-gray-700">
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
          <p className="text-xs p-1 bg-red-50 rounded-md text-red-500">
            {errors.saveMiscLinks.message}
          </p>
        )}

        <SessionDetails register={register} control={control} errors={errors} />
        <SubmitButton
          successMessage={successMessage}
          isSaving={isSessionSaving}
        />
      </form>

      <SubmitFeedback
        successMessage={successMessage}
        errorMessage={errorMessage}
      />
    </div>
  );
}
