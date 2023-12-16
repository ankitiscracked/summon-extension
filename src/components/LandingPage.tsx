import { useFirebase } from "~utils/hooks";
import Home from "./Home";
import LoadingSpinner from "./LoadingSpinner";

export default function LandingPage() {
  const { isLoading, user, onLogin } = useFirebase();

  if (user) {
    return <Home />;
  }

  return (
    <div className="flex h-[560px] w-96 flex-col items-center justify-center">
      <p className="text-2xl font-bold text-gray-700">
        Batteries included bookmarking
      </p>
      <p className="text-xs font-semibold text-gray-400">
        Never lose any link again
      </p>
      <div className="mt-8 flex items-center space-x-2">
        <button
          className="rounded-md border bg-slate-500 px-2
        py-1 text-white outline-none
        hover:bg-slate-600 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2"
          onClick={() => onLogin()}>
          Login with Google
        </button>
        {isLoading && <LoadingSpinner />}
      </div>
    </div>
  );
}
