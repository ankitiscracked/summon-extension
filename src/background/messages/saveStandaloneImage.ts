import axios from "axios";
import { GoogleAuthProvider, User, signInWithCredential } from "firebase/auth";

import type { PlasmoMessaging } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~firebase";

const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {


      console.error(chrome.runtime.lastError);
      return;
    }


      try {
        const userCredential = await signInWithCredential(auth, credential);
        const user = userCredential.user;
        await fetch(`${SUMMON_API_BASE}/links`, {
          method: "POST",
          body: JSON.stringify(req.body),
          headers: {

            "Content-Type": "application/json"
          }
        });
      } catch (e) {
        console.error(e);
      }
      res.send("");
    }
  });
};

export default handler;
