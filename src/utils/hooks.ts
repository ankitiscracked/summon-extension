import {
  browserLocalPersistence,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithCredential,
  User
} from "firebase/auth";
import { useEffect, useState } from "react";

import { firebaseAuth as auth } from "~firebase";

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
