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
      <span className="text-4xl font-bold italic text-amber-900">Summon</span>
      <span className="main-caption mt-8 text-[40px] font-bold text-amber-900 ">
        Remix the internet
      </span>
      <span className="px-8 font-sans text-sm text-gray-500">
        Summon is the fastest and funkiest way to curate and publish your
        personal internet
      </span>
      <div className="mt-12 flex items-center space-x-2">
        <button
          className="rounded-md bg-orange-100 px-4 py-1
        text-sm font-semibold text-amber-900
        outline-none hover:bg-amber-800 hover:text-white"
          onClick={() => onLogin()}>
          Login with Google
        </button>
        {isLoading && <LoadingSpinner />}
      </div>
    </div>
  );
}
