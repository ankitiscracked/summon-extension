import LoadingSpinner from "./LoadingSpinner";

export default function SubmitButton({ successMessage, isSaving }) {
  return (
    <div className="flex space-x-2 items-center">
      <button
        disabled={!!successMessage}
        type="submit"
        className="w-16 rounded-md border py-1
        bg-slate-500 hover:bg-slate-600 text-white
    outline-none focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
    disabled:opacity-25">
        Save
      </button>
      {isSaving && <LoadingSpinner />}
    </div>
  );
}
