import Header from "~components/Header";
import LinkForm from "~components/LinkForm";
import SessionForm from "~components/SessionForm";
import { useFirebase } from "~utils/hooks";

import "./style.css";

function IndexPopup() {
  const { user, isLoading, onLogin } = useFirebase();
  console.log("user: ", user);
  return (
    <>
      {!user ? (
        <div className="flex w-96 h-[560px] items-center flex-col justify-center">
          <p className="font-bold text-2xl text-gray-600">
            Batteries included bookmarking
          </p>
          <p className="font-semibold text-gray-300 text-xs">
            Never lose any link again
          </p>
          <button
            className="border rounded-md px-2 py-1 border-gray-500 mt-8"
            onClick={() => onLogin()}>
            Login with Google
          </button>
        </div>
      ) : (
        <>
          {isLoading && (
            <div>
              <p>Loading...</p>
            </div>
          )}
          <div className="flex w-96 flex-col p-4">
            <Header />
            <div className="mb-12 flex flex-col space-y-8">
              <LinkForm />
              <SessionForm />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default IndexPopup;
