export default function SubmitFeedback({ successMessage, errorMessage }) {
  return (
    <div className="mt-4 font-sans">
      {successMessage && (
        <p className="text-xs p-2 font-semibold bg-green-50 rounded-md text-green-500">
          {successMessage}
        </p>
      )}
      {errorMessage && (
        <p className="text-xs p-2 font-semibold bg-red-50 rounded-md text-red-400">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
