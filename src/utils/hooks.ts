import {
  GoogleAuthProvider,
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithCredential,
  type User
} from "firebase/auth";
import React, {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction
} from "react";

import { firebaseAuth as auth } from "~utils/authUtils";

setPersistence(auth, browserLocalPersistence);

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

export function useTextSelection(
  divRef: React.MutableRefObject<HTMLElement>,
  setSelection: Dispatch<SetStateAction<string>>,
  clearStatusMessages: () => void
) {
  const mouseXWhenLastDown = useRef(null);

  const handleSelectionChange = (e: MouseEvent) => {
    const dialogRectLeft = divRef.current?.getBoundingClientRect().left;
    const dialogRectBottom = divRef.current?.getBoundingClientRect().bottom;

    // do nothing if clicked anywhere inside the dialog
    if (e.clientX > dialogRectLeft && e.clientY < dialogRectBottom) return;

    // remove the selection if clicked anywhere outside the dialog
    // otherwise set the state to the current selected text
    if (e.clientX !== mouseXWhenLastDown.current) {
      setSelection(window.getSelection().toString());
    } else {
      setSelection(null);
      clearStatusMessages();
    }
  };

  function handleMouseDown(e: MouseEvent) {
    mouseXWhenLastDown.current = e.clientX;
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleSelectionChange);
    return () => {
      console.log("tearing up...");
      document.removeEventListener("mouseup", handleSelectionChange);
      document.removeEventListener("mouseup", handleMouseDown);
    };
  }, []);
}
