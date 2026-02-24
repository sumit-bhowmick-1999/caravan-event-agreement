import { useEffect, useState } from "react";
import {
  signInWithPopup,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  signOut,
} from "firebase/auth";
import { auth, provider, db } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import logo from "../assets/google.png";
import logos from "../assets/firebase.png";
import logoss from "../assets/react.png";

import "./ClientPage.css"; // custom CSS for styling

export default function ClientPage() {
  const [user, setUser] = useState(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await saveToUserCollection(currentUser);
      }
    });
    return () => unsub();
  }, []);

  const handleLogin = async () => {
    try {
      await setPersistence(auth, browserLocalPersistence);
      const result = await signInWithPopup(auth, provider);
      const loggedInUser = result.user;
      setUser(loggedInUser);
      await saveToUserCollection(loggedInUser);
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const saveToUserCollection = async (user) => {
    const docRef = doc(db, "users", user.uid);
    await setDoc(
      docRef,
      {
        uid: user.uid,
        email: user.email,
        name: user.displayName,
        photoURL: user.photoURL,
        lastLogin: new Date().toISOString(),
      },
      { merge: true }
    );
  };

  const handleCompanyLogin = async () => {
    setError("");
    const docRef = doc(db, "companies", user.uid);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const data = snap.data();
      if (data.password === password) {
        navigate("/clients/dashboard", { state: data });
      } else {
        setError("❌ Incorrect password.");
      }
    } else {
      setError("❌ No company record found. Please register.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="client-page">
      <div className="container">
        <h1 className="brand">
          <i className="fas fa-campground text-danger"></i> Caravan Event Management
        </h1>
        <p className="tagline">
          We plan. We execute. We deliver memorable experiences.
        </p>

        {user ? (
          <div className="card-box">
            <img src={user.photoURL} alt="user" className="profile-pic" />
            <h3>
              <i className="fas fa-user-circle text-danger"></i> {user.displayName}
            </h3>
            <p className="text-muted">
              <i className="fas fa-envelope"></i> {user.email}
            </p>

            <div className="login-section">
              <h4>
                <i className="fas fa-building-lock text-danger"></i> Company Login
              </h4>
              <input type="text" value={user.email} disabled />
              
              <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Enter Password to Log in<br/>
              <input
                type="text"
                placeholder="Enter company password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              /></label>

              <button className="btn-primary" onClick={handleCompanyLogin}>
                <i className="fas fa-sign-in-alt"></i> Continue
              </button>
              {error && <p className="error">{error}</p>}

              <p className="register-text">
                Not registered?{" "}
                <span onClick={() => navigate("/clients/register")}>
                  Register now
                </span>
              </p>
            </div>

            <button className="btn-secondary" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        ) : (<>
          <button className="btn-primary" onClick={handleLogin}>
            <i className="fab fa-google"></i> Sign in with Google
          </button>
           <br/><br/><br/>
          <strong>DEV TOOLS USED </strong><br/>
          <img src={logo} alt="Logo" style={{ width: "40px" }} />
          <img src={logos} alt="Logo" style={{ width: "40px" }} />
          <img src={logoss} alt="Logo" style={{ width: "40px" }} />
          </>
        )}
      </div>
    </div>
  );
}
