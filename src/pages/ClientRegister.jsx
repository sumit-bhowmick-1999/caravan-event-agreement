import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";

import "@fortawesome/fontawesome-free/css/all.min.css";
import { getDoc, doc, setDoc } from "firebase/firestore";


export default function ClientRegister() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // ✅ Wait for Firebase auth to load properly
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/clients"); // redirect to login if not authenticated
      }
      setLoading(false);
    });
    return () => unsub();
  }, [navigate]);

 const handleRegister = async () => {
  if (!companyName || !phone || !password) {
    setMessage("⚠️ Please fill all fields.");
    return;
  }

  if (!user) {
    setMessage("❌ User not found. Please log in again.");
    return;
  }

  const docRef = doc(db, "companies", user.uid);
  const existingDoc = await getDoc(docRef);

  if (existingDoc.exists()) {
    setMessage("❗ This account is already registered.");
    return;
  }

  // Safe to create new document
  await setDoc(docRef, {
    uid: user.uid,
    email: user.email,
    company_name: companyName,
    phone,
    password,
    createdAt: new Date().toISOString(),
  });

  setMessage("✅ Registered successfully!");

  setTimeout(() => {
    navigate("/clients/dashboard");
  }, 1500);
};

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!user) return null;

  return (
    <div style={styles.container}>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
        rel="stylesheet"
      />

      <div style={styles.card}>
        <h1 style={styles.title}>
          <i className="fas fa-campground" style={{ color: "#d90429" }}></i>{" "}
          Caravan Event Organisers
        </h1>
        <p style={styles.subtext}>
          We bring your celebrations to life with elegance and creativity.
        </p>
        <h2 style={styles.heading}>
          <i className="fas fa-user-plus"></i> Register Your Company
        </h2>

        <p style={styles.email}>
          <i className="fas fa-envelope"></i> Email: <b>{user?.email}</b>
        </p>

<label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Set Company Name <br/>
        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          style={styles.input}
        /> </label>
      
      <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Set Phone Number <br/>
  <input
  type="number"
  placeholder="Phone Number"
  autoComplete="off" // 🔒 prevents autofill
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  style={styles.input}
/> </label>

<label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Set Password <br/>
        <input
          type="text"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        /> </label>

        <button onClick={handleRegister} style={styles.button}>
          <i className="fas fa-check-circle"></i> Register Company
        </button>
        <p className="register-text">
          Already registered?{" "}
          <span onClick={() => navigate("/clients")}>Login now</span>
        </p>
        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}


const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "2rem",
    borderRadius: "16px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    width: "100%",
    textAlign: "center",
  },
  title: {
    fontSize: "1.5rem",
    color: "#d90429",
    marginBottom: "0.5rem",
  },
  subtext: {
    fontSize: "0.95rem",
    color: "#555",
    marginBottom: "1.5rem",
  },
  heading: {
    fontSize: "1.2rem",
    color: "#333",
    marginBottom: "1rem",
  },
  email: {
    fontSize: "0.9rem",
    marginBottom: "1rem",
    color: "#666",
  },
  input: {
    width: "100%",
    padding: "0.8rem",
    margin: "0.5rem 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    backgroundColor: "#d90429",
    color: "#fff",
    padding: "0.8rem 1.2rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "1rem",
    fontSize: "1rem",
    width: "100%",
  },
  message: {
    marginTop: "1rem",
    color: "#28a745",
    fontWeight: "bold",
  },
};
