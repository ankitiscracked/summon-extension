import {
  GoogleAuthProvider,
  User,
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithCredential
} from "firebase/auth";
import { useEffect, useReducer, useRef, useState } from "react";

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
  const clientX = useRef(null);

  const handleSelectionChange = (e: MouseEvent) => {
    const selected = window.getSelection().toString();
    if (e.clientX !== clientX.current && selected.length > 1) {
      setSelection(window.getSelection());
      forceUpdate();
    } else {
      setSelection(null);
      forceUpdate();
    }
  };

  function handleMouseDown(e: MouseEvent) {
    clientX.current = e.clientX;
  }

  useEffect(() => {
    setSelection(window.getSelection());
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleSelectionChange);
    return () => {
      document.removeEventListener("mouseup", handleSelectionChange);
      document.removeEventListener("mouseup", handleMouseDown);
    };
  }, []);

  return { selection, setSelection };
}

export function useForceUpdate(): () => void {
  const [, update] = useReducer(reducer, 0);
  return update;
}
