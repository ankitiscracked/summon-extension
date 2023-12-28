import LoadingSpinner from "./LoadingSpinner";

export default function SubmitButton({ isFormValid, isSaving }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={!isFormValid || isSaving}
        type="submit"
        className="w-20 rounded-full bg-amber-800 px-2 py-1 text-sm text-white disabled:opacity-25">
        Save
      </button>
      {isSaving && <LoadingSpinner />}
    </div>
  );
}
