import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithRedirect,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  setDoc,
  doc,
  serverTimestamp,
  getDoc,
  addDoc,
  collection,
  updateDoc,
  arrayUnion,
  getDocs,
} from "firebase/firestore";

const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const fireStore = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser || null);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const createUserWithEmail = async (email, password, name, username) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(fireStore, "users", res.user.uid), {
        uid: res.user.uid,
        email,
        name,
        username,
        profilePhoto,
        createdAt: serverTimestamp(),
      });
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;

      const baseUsername = user.email?.split("@")[0].toLowerCase();
      const uniqueUsername = `${baseUsername}_${Date.now()
        .toString()
        .slice(-6)}`;

      await setDoc(
        doc(fireStore, "users", user.uid),
        {
          uid: user.uid,
          email: user.email,
          name: user.displayName,
          profilePhoto: user.photoURL,
          username: uniqueUsername,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("Google login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const LoginwithEmail = async (email, password) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } finally {
      setLoading(false);
    }
  };

  const Logout = async () => {
    await signOut(auth);
  };

  const getUser = async () => {
    const snapshot = await getDoc(doc(fireStore, "users", user.uid));
    if (snapshot.exists()) {
      return snapshot.data();
    } else {
      console.log("User not found");
      return null;
    }
  };

  const CreatePost = async (texts) => {
    if (!user?.uid) return;

    const userSnap = await getDoc(doc(fireStore, "users", user.uid));
    if (!userSnap.exists()) return;
    const userData = userSnap.data();
    const postRef = await addDoc(collection(fireStore, "posts"), {
      text: texts,
      uid: user.uid,
      username: userData.username,
      name: userData.username,
      profilePhoto: userData.profilePhoto,
      createdAt: serverTimestamp(),
    });

    await updateDoc(doc(fireStore, "users", user?.uid), {
      posts: arrayUnion(postRef.id),
    });
  };

  const GetPosts = async () => {
    const snapshot = await getDocs(collection(fireStore, "posts"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        loading,
        isLoggedIn: !!user,
        createUserWithEmail,
        googleLogin,
        LoginwithEmail,
        getUser,
        Logout,
        CreatePost,
        GetPosts,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};
