import { useEffect, useState } from "react";
import {
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  signOut,
} from "firebase/auth";
import { auth, provider, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import logo from "../assets/google.png";
import logos from "../assets/firebase.png";
import logoss from "../assets/react.png";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setEmail(currentUser.email);
        validateAdmin(currentUser);
      } else {
        setUser(null);
      }
    });

    getRedirectResult(auth).then((result) => {
      if (result?.user) {
        setEmail(result.user.email);
        validateAdmin(result.user);
      }
    });

    return () => unsub();
  }, []);

  const validateAdmin = async (loggedInUser) => {
    const docRef = doc(db, "admin", loggedInUser.uid);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      setUser(loggedInUser);
      setError("");
    } else {
      await signOut(auth);
      setUser(null);
      setError("❌ Access denied. You are not an admin.");
    }
  };

  const handleLogin = async () => {
    setError("");
    try {
      await setPersistence(auth, browserLocalPersistence);
      const result = await signInWithPopup(auth, provider);
      setEmail(result.user.email);
      await validateAdmin(result.user);
    } catch (err) {
      if (err.message.includes("missing initial state") || err.code === "auth/popup-blocked") {
        console.warn("Popup failed, switching to redirect");
        await signInWithRedirect(auth, provider);
      } else {
        console.error("Login failed:", err);
        setError("Login failed. Try again.");
      }
    }
  };

  const handleInsideLogin = async () => {
    setError("");
    if (!user) return setError("Please sign in first.");

    try {
      const docRef = doc(db, "admin", user.uid);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        const data = snap.data();
        if (password === data.password) {
          navigate("/admin/dashboard", { state: data });
        } else {
          setError("❌ Incorrect password.");
        }
      } else {
        setError("❌ Admin record not found.");
      }
    } catch (err) {
      console.error("Admin verification failed:", err);
      setError("Something went wrong.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setPassword("");
    setEmail("");
    setError("");
  };

  return (
    <div style={styles.wrapper}>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div style={styles.card}>
        <h2 style={styles.heading}>
          <i className="fas fa-user-shield" style={{ marginRight: 10 }}></i>
          Admin Login 
        </h2>
        <p style={styles.subtext}>Celebrating moments, managing them better 🚩</p>

        {!user ? (
          <>
            <button onClick={handleLogin} style={styles.loginBtn}>
              <i className="fab fa-google"></i> Sign in with Google
            </button>
            <br /><br /><br />
            <strong>DEV TOOLS USED </strong><br />
            <img src={logo} alt="Logo" style={{ width: "40px" }} />
            <img src={logos} alt="Logo" style={{ width: "40px" }} />
            <img src={logoss} alt="Logo" style={{ width: "40px" }} />
          </>
        ) : (
          <>
            <img src={user.photoURL} alt="Admin" style={styles.profileImg} />
            <h3 style={styles.username}>{user.displayName}</h3>
            <p style={styles.email}>
              <i className="fas fa-envelope"></i> {user.email}
            </p>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>

            <div style={styles.form}>
              <h4 style={{ color: "#d32f2f" }}>🔐 Enter Admin Password</h4>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
              <input
                type="password"
                value={password}
                placeholder="Enter admin password"
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
              <button onClick={handleInsideLogin} style={styles.loginInsideBtn}>
                <i className="fas fa-lock"></i> Go to Inside Dashboard
              </button>
              {error && <p style={styles.error}>{error}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f8f8f8",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
  },
  card: {
    background: "#fff",
    padding: "2.5rem",
    borderRadius: "12px",
    maxWidth: "450px",
    width: "100%",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    color: "#d32f2f",
    fontSize: "22px",
    marginBottom: "0.5rem",
  },
  subtext: {
    color: "gray",
    fontSize: "14px",
    marginBottom: "1.5rem",
  },
  loginBtn: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
  },
  profileImg: {
    borderRadius: "50%",
    height: "80px",
    width: "80px",
    marginBottom: "1rem",
  },
  username: {
    fontWeight: 600,
    fontSize: "18px",
    color: "#333",
    marginBottom: "4px",
  },
  email: {
    fontSize: "14px",
    color: "gray",
    marginBottom: "1rem",
  },
  logoutBtn: {
    backgroundColor: "#777",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    marginBottom: "1rem",
  },
  form: {
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
  },
  loginInsideBtn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "15px",
    marginTop: "8px",
    cursor: "pointer",
  },
  error: {
    color: "#d32f2f",
    marginTop: "0.5rem",
    fontSize: "14px",
    fontWeight: "500",
  },
};
