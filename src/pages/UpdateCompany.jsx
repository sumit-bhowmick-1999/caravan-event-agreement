import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function UpdateCompany() {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [modal, setModal] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    if (!location.state) {
      navigate("/clients");
    } else {
      setFormData(location.state);
    }
  }, [location, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "companies", formData.uid);
      await updateDoc(docRef, {
        ...formData,
        updatedAt: new Date().toISOString(),
      });
      setModal({ show: true, message: "✅ Company details updated!", type: "success" });
    } catch (err) {
      setModal({ show: true, message: "❌ Error updating details. Try again.", type: "error" });
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/clients");
  };

  if (!formData) return null;

  return (
    <div style={styles.container}>
      <PopupModal modal={modal} onClose={() => {
        setModal({ ...modal, show: false });
        if (modal.type === "success") navigate("/clients/dashboard", { state: formData });
      }} />

      <header style={styles.header}>
        <h1><i className="fas fa-campground"></i> Caravan Event Management</h1>
        <p>We turn visions into vibrant experiences — managing stalls, exhibitions, and cultural showcases with flair and precision.</p>
      </header>

      <div style={styles.card}>
        <strong style={styles.title} >Please fill up all the details to view agreement paper</strong>
        <h2 style={styles.title}><i className="fas fa-pen-to-square"></i> Update Company Info</h2>
<hr/>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Company Name <br/><br/>
          <input name="company_name" value={formData.company_name || ""} onChange={handleChange} placeholder="Company Name" style={styles.input} />
         </label>

         <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Phone Number  <br/><br/>
          <input name="phone" value={formData.phone || ""} onChange={handleChange} placeholder="Phone" style={styles.input} />
          </label>

          <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Password   <br/><br/>
          <input name="password" type="text" value={formData.password || ""} onChange={handleChange} placeholder="Password" style={styles.input} />
        </label>

         <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Address  <br/><br/>
          <input name="address" value={formData.address || ""} onChange={handleChange} placeholder="Address" style={styles.input} />
        </label>

        <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Services   <br/><br/>
          <input name="services" value={formData.services || ""} onChange={handleChange} placeholder="Services" style={styles.input} />
        </label>

        <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Additional Info (Optional) <br/><br/>
          <input name="additional" value={formData.additional || ""} onChange={handleChange} placeholder="Additional Info" style={styles.input} />
          </label>

      <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Choose Stall Type   <br/><br/>
          <select
  name="stallCategory"
  value={formData.stallCategory || ""}
  onChange={handleChange}
  style={styles.input}
>
  <option value="" disabled>
    -- Select Stall --
  </option>
  <option value="Front Open Stall">Front Open Stall</option>
  <option value="Corner Stall">Corner Stall</option>
  <option value="Choose Your Own Stall">Choose Your Own Stall</option>
</select>
</label>

      <label style={{ display: "block", marginBottom: "8px", color: "red", fontWeight: "bold" }}>
 Choose Business Type    <br/><br/>
          <select
  name="type"
  value={formData.type || ""}
  onChange={handleChange}
  style={styles.input}
>
  <option value="" disabled>
    -- Select Business --
  </option>
  <option value="Sole Proprietorship">Sole Proprietorship</option>
  <option value="LLP">LLP</option>
  <option value="Pvt Ltd">Pvt Ltd</option>
</select>
</label>

          <button type="submit" style={{ ...styles.button, backgroundColor: "#d9534f" }}>
            <i className="fas fa-save"></i> Update
          </button>

          <button type="button" onClick={() => navigate("/clients/dashboard", { state: formData })} style={{ ...styles.button, backgroundColor: "#6c757d" }}>
            <i className="fas fa-arrow-left"></i> Back to Dashboard
          </button>

          <button type="button" onClick={handleLogout} style={{ ...styles.button, backgroundColor: "#343a40" }}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </form>
      </div>
    </div>
  );
}

// ✅ Modal Popup Component
function PopupModal({ modal, onClose }) {
  if (!modal.show) return null;
  return (
    <div style={modalStyles.overlay}>
      <div style={{ ...modalStyles.modal, borderColor: modal.type === "success" ? "#28a745" : "#dc3545" }}>
        <p style={{ fontSize: "1.2rem", color: modal.type === "success" ? "#28a745" : "#dc3545" }}>
          {modal.message}
        </p>
        <button onClick={onClose} style={modalStyles.closeBtn}>OK</button>
      </div>
    </div>
  );
}

// 🧾 Styles
const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    padding: "2rem",
  },
  header: {
    backgroundColor: "#d9534f",
    color: "#fff",
    textAlign: "center",
    padding: "1.5rem",
    borderRadius: "10px",
    marginBottom: "2rem",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "2rem",
    maxWidth: "500px",
    margin: "0 auto",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "1rem",
    color: "#dc3545",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem 1rem",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1rem",
     width: "100%", 
  },
  button: {
    padding: "0.75rem 1rem",
    color: "#fff",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  modal: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "10px",
    textAlign: "center",
    border: "2px solid",
    minWidth: "300px",
  },
  closeBtn: {
    marginTop: "1rem",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "0.5rem 1.2rem",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
