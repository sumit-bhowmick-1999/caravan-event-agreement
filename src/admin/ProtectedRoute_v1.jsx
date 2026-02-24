import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        if (adminOnly) {
          const adminRef = doc(db, "admin", currentUser.uid);
          const adminSnap = await getDoc(adminRef);
          if (adminSnap.exists()) {
            setUser(currentUser);
            setIsAdmin(true);
          } else {
            setUser(currentUser); // logged in but not admin
            setIsAdmin(false);
          }
        } else {
          setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setAuthChecked(true);
    });

    return () => unsubscribe();
  }, [adminOnly]);

  if (!authChecked) {
    return <p style={{ textAlign: "center", padding: "2rem" }}>⏳ Checking access...</p>;
  }

  if (!user) {
    return <Navigate to="/admin" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
