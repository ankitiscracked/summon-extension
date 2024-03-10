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
