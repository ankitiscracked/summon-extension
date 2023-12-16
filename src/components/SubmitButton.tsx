import LoadingSpinner from "./LoadingSpinner";

export default function SubmitButton({ isFormValid, isSaving }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={!isFormValid || isSaving}
        type="submit"
        className="w-16 rounded-md border bg-slate-500
        py-1 text-white outline-none
    hover:bg-slate-600 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
    disabled:opacity-25">
        Save
      </button>
      {isSaving && <LoadingSpinner />}
    </div>
  );
}
