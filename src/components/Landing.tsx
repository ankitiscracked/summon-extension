import { useFirebase } from "~utils/hooks";
import Home from "./Home";
import LoadingSpinner from "./LoadingSpinner";

export default function Landing() {
  const { isLoading, user, onLogin } = useFirebase();

  if (user) {
    return <Home />;
  }

  return (
    <div className="flex w-96 h-[560px] items-center flex-col justify-center">
      <p className="font-bold text-2xl text-gray-700">
        Batteries included bookmarking
      </p>
      <p className="font-semibold text-gray-400 text-xs">
        Never lose any link again
      </p>
      <div className="flex space-x-2 mt-8 items-center">
        <button
          className="border rounded-md px-2 py-1
        bg-slate-500 hover:bg-slate-600 text-white
        outline-none focus:ring-1 focus:ring-slate-400 focus:ring-offset-2"
          onClick={() => onLogin()}>
          Login with Google
        </button>
        {isLoading && <LoadingSpinner />}
      </div>
    </div>
  );
}
