import summonLogo from "data-base64:~assets/Summon.png";
import Landing from "~components/Landing";
import { useFirebase } from "~utils/hooks";

import "@fontsource/inter";
import Home from "~components/Home";
import "./style.css";

function IndexPopup() {
  const { user, loggedOut } = useFirebase();

  if (loggedOut) {
    return <Landing />;
  }

  return (
    <>
      {user ? (
        <Home />
      ) : (
        <div className="flex w-96 h-[560px] items-center flex-col justify-center">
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
