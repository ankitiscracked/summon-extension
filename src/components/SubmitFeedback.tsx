export default function SubmitFeedback({ successMessage, errorMessage }) {
  return (
    <div className="mt-4 font-sans">
      {successMessage && (
        <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
          {successMessage}
        </p>
      )}
      {errorMessage && (
        <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
