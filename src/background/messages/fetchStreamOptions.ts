import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";

import type { PlasmoMessaging } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~firebase";

const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

const handler: PlasmoMessaging.Handler = async (req, res) => {


      console.error(chrome.runtime.lastError);
      return;
    }


      const userCredential = await signInWithCredential(auth, credential);
      const user = userCredential.user;
      const response = await fetch(
        `${SUMMON_API_BASE}/streams?query=${req.body.query}`,
        {
          method: "GET",
          headers: {

            "Content-Type": "application/json"
          }
        }
      );
      const streams = await response.json();
      res.send(streams);
    }
  });
};

export default handler;
