import { GoogleAuthProvider, User, signInWithCredential } from "firebase/auth";

import type { PlasmoMessaging } from "@plasmohq/messaging";

import { firebaseAuth as auth } from "~firebase";
import type { SaveStreamPayload, UpdateStreamPayload } from "~types";

const SUMMON_API_BASE = process.env.PLASMO_PUBLIC_SUMMON_API_BASE;

async function callStreamApi(
  payload: SaveStreamPayload | UpdateStreamPayload,
  user: User
) {
  const url =
    payload.op === "SAVE"
      ? `${SUMMON_API_BASE}/streams`
      : `${SUMMON_API_BASE}/streams/${payload.streamId}`;

  await fetch(url, {
    method: payload.op,
    body: JSON.stringify(payload),
    headers: {

      "Content-Type": "application/json"
    }
  });
}

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
  const payload: SaveStreamPayload | UpdateStreamPayload = req.body;



      console.error(chrome.runtime.lastError);
      return;
    }

    try {

      const userCredential = await signInWithCredential(auth, credential);
      const user = userCredential.user;
      await callStreamApi(payload, user);
    } catch (error) {
      console.error("Failed to save image to the stream", error);
    }
    res.send("");
  });
};

export default handler;
