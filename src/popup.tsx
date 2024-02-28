import summonLogo from "data-base64:~assets/Summon.png";
import LandingPage from "~components/LandingPage";
import { useFirebase } from "~utils/hooks";

import "@fontsource-variable/figtree";
import Home from "~components/Home";
import "./style.css";

function IndexPopup() {
  const { user, loggedOut } = useFirebase();

  if (loggedOut) {
    return <LandingPage />;
  }

  return (
    <>
      {user ? (
        <Home />
      ) : (
        <div className="flex h-[560px] w-96 flex-col items-center justify-center">
          <div>
            <img
              src={summonLogo}
              alt="Summon Logo"
              style={{ width: 64, height: 64 }}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default IndexPopup;
