import {
  GoogleAuthProvider,
  User,
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithCredential
} from "firebase/auth";
import { useEffect, useReducer, useState } from "react";

import { firebaseAuth as auth } from "~firebase";

setPersistence(auth, browserLocalPersistence);

const reducer = (value: number) => (value + 1) % 1000000;

export const useFirebase = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User>(null);
  const [loggedOut, setLoggedOut] = useState(false);

  const onLogout = async () => {
    setIsLoading(true);
    if (user) {
      await auth.signOut();
    }
  };

  const onLogin = () => {
    setIsLoading(true);


        console.error(chrome.runtime.lastError);
        setIsLoading(false);
        return;
      }


        try {
          await signInWithCredential(auth, credential);
        } catch (e) {
          console.error("Could not log in. ", e);
        }
      }
    });
  };

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setIsLoading(false);
      if (!user) {
        setLoggedOut(true);
      }
      setUser(user);
    });
  }, []);

  return {
    isLoading,
    user,
    onLogin,
    onLogout,
    loggedOut
  };
};

export function useTextSelection() {
  const forceUpdate = useForceUpdate();
  const [selection, setSelection] = useState<Selection | null>(null);
  const handleSelectionChange = () => {
    const selected = window.getSelection().toString();
    if (selected.length > 0) {
      setSelection(window.getSelection());
      forceUpdate();
    }
  };

  useEffect(() => {
    setSelection(window.getSelection());
    document.addEventListener("mouseup", handleSelectionChange);
    return () => document.removeEventListener("mouseup", handleSelectionChange);
  }, []);

  return { selection, setSelection };
}

export function useForceUpdate(): () => void {
  const [, update] = useReducer(reducer, 0);
  return update;
}

export function getEndCoordinates(selection: Selection) {
  const range = selection.getRangeAt(0);
  const endNode = range.endContainer;
  const endOffset = range.endOffset;
  const positionRange = document.createRange();
  positionRange.setStart(endNode, endOffset);
  positionRange.collapse(true);
  const rect = positionRange.getBoundingClientRect();
  const clientX = rect.left + window.scrollX;
  const clientY = rect.top + window.scrollY;
  return { x: clientX, y: clientY };
}
