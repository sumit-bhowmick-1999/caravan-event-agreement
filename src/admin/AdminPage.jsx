import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const adminCollection = collection(db, "admin");
    const snapshot = await getDocs(adminCollection);

    let success = false;
    let adminData = null;

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.email === email && data.password === password) {
        success = true;
        adminData = data;
      }
    });

    if (success) {
      localStorage.setItem("admin", JSON.stringify(adminData));
      navigate("/admin/dashboard");
    } else {
      setError("❌ Invalid email or password");
    }
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', background: 'linear-gradient(135deg, #cc0000, #660000)'
    }}>
      <div style={{
        background: '#fff',
        padding: '40px',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
        width: '400px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '32px',
          color: '#cc0000',
          marginBottom: '10px'
        }}>🎪 Caravan Event Management</h1>
        <p style={{
          fontSize: '14px',
          color: '#555',
          marginBottom: '25px',
          fontStyle: 'italic'
        }}>Crafting unforgettable memories through world-class event experiences</p>

        <h2 style={{
          fontSize: '24px',
          color: '#333',
          marginBottom: '20px'
        }}>Admin Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          {error && (
            <p style={{ color: '#cc0000', fontSize: '14px', marginBottom: '15px' }}>{error}</p>
          )}
          <button type="submit" style={{
            width: '100%',
            backgroundColor: '#cc0000',
            color: '#fff',
            padding: '14px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#a80000'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#cc0000'}
          >🚀 Login</button>
        </form>
      </div>
    </div>
  );
}
