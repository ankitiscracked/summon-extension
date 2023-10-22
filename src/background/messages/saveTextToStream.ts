import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";

import type { PlasmoMessaging } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~firebase";

const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
  const payload = {
    id: req.body.id,
    note: { chunks: [req.body.note] },
    sourceUrl: req.body.sourceUrl
  };



      console.error(chrome.runtime.lastError);
      return;
    }


      try {
        const userCredential = await signInWithCredential(auth, credential);
        const user = userCredential.user;
        await fetch(`${SUMMON_API_BASE}/streams/${req.body.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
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
