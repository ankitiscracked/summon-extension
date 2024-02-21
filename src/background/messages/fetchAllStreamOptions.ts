import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";

import type { PlasmoMessaging } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~utils/authUtils";

const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

const handler: PlasmoMessaging.Handler = async (req, res) => {


      console.error(chrome.runtime.lastError);
      return;
    }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);


      const userCredential = await signInWithCredential(auth, credential);
      const user = userCredential.user;

      try {
        const response = await fetch(
          `${SUMMON_API_BASE}/streams/options?query=${req.body.query}`,
          {
            method: "GET",
            headers: {

              "Content-Type": "application/json"
            },
            signal: controller.signal
          }
        );
        const streams = await response.json();
        res.send(streams);
      } catch (error) {
        res.send(null);
      } finally {
        clearTimeout(timeoutId);
      }
    }
  });
};

export default handler;
