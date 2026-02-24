import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function TermsAndConditions() {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  
  const [digitalSignature, setDigitalSignature] = useState("");
const [scanSignature, setScanSignature] = useState(null);
const [errorscan, setErrorscan] = useState("");

  const [loadingScan, setLoadingScan] = useState(false); // ✅ ADD THIS LINE

  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const [modal, setModal] = useState({ show: false, message: "", type: "success" });

  const location = useLocation();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);


  const slides = [
  " This Commercial Agreement ('Agreement') is made and entered into on this [DATE], by and between: “CARAVAN EVENTS” a registered LLP under the Limited Liability Partnership Act,2008, situated and based out of Kolkata, West Bengal, India with it’s registered address situated at 183, Migc, Jodhpur Gardens, beside Honda Showroom, Kolkata-700045 and herein represented by it’s Partner/signatory, i.e. Arghya De here in after referred to as  PARTY 1 AND “ ___________ “ a Sole proprietorship/LLP/Pvt. Ltd. form of business, situated and based out of  ______________ and herein represented by it’s Owner/(s) as PARTY 2.",

  " (1.) Definitions and Interpretation: For the purposes of this Agreement, the following terms shall have the meanings set out below: (1.1) 'Products': The tangible goods/ items/ services  to be sold and supplied by Party No. 2 to Party No. 1 and to it’s external stakeholders. (1.2) 'Confidential Information': Any information that is disclosed by one Party to the other Party during the course of this Agreement, including but not limited to trade secrets, customer lists, pricing strategies, intellectual property, and business plans, which is either marked as confidential or would reasonably be understood to be confidential in nature. (1.3) Output of Business in lieu of PARTY 2: Any business conducted/operated and the output arising out of (in lieu of monetary considerations) it is not guaranteed and limited to any internal or external control of PARTY 2, here. PARTY 1 does not and will not take any sole responsibility in conducting the operation of the respective stall/business here through the course/tenure of the EVENT as has been mentioned within the tenure of days, herein. (1.4) EVENT: The term herein represents the following of circumstances as and has been decided herein by PARTY 1 through the tenure of 8th of August, 9th of August and 10th of August,2025. ",

  " (2.) Purpose of the Agreement: This Agreement is entered into for the purpose of defining the commercial relationship between the Parties in relation to the provision and receipt of [Products/Services], as outlined in this Agreement. Party 1 agrees to provide Party 2 with the Products/Services, and Party 2 agrees to facilitate the Products/Services to it’s external stakeholders from Party 1 in accordance with the terms of this Agreement. Further it is to be noted here that similar forms of business arising out in the EVENT mentioned herein shall and will be allowed and can co-exist. ",
 
  " (3.) Scope of Work and Deliverables: (3.1) Services Provided: In through the course of Event on the mentioned dates herein, “CARAVN EVENTS”, i.e. PARTY 1, will and shall provide the following: (CCTV, Security professionals). Party 2 agrees to deliver the following Products/Services here through the course of this “Event”, Product(s): The following are the products/deliverables as can be termed herein within the scope of this agreement: _______________ Both Parties agree that any amendments to the Products/Services, including modifications, additional work, or variations, shall be mutually agreed upon and shall be incorporated as amendments to this Agreement, if required. ",

" (4.) Payment Terms: (4.1) Payment Method- Payment for the Products/Services shall be made by Party 2 to Party 1 via [e.g., bank transfer, cheque, demand draft, etc.] to the following bank account-> Bank Name: Unity Bank, Account Number: 070411991000131, IFSC Code: UNBA0000704, Beneficiary Name: [Caravan Event Management]. (4.2) Payment Schedule: Payments shall be made in accordance with the following terms- Advance Payment- An advance payment of INR (7,000/6,000/5,000/3,000) shall be paid by Party 2 on the day of signing this Agreement. It is to be noted and mutually agreed herein that any consideration paid in terms of “Advance payment” shall and will not be refunded, at any circumstance. Installments Payments: The remaining amount shall be paid on or before 10 (Ten) working days, or as may be conveyed by PARTY 1 to Party 2 here, from the date of commencement of the “Event”. (4.3) Taxes All payments under this Agreement are exclusive of any applicable taxes, if any (including Goods and Services Tax, or GST) which shall be paid by Party 2 in addition to the agreed amounts, as per applicable laws in India.",

" (5.) Stall category: Party 2 herein agrees to book __________ stall here in within the premises of the said “Event” here and consents to the same without any coercion.",

" (6.) Term and Termination: (6.1) Term- This Agreement shall commence on the 8th of August, 2025 and shall remain in effect for a period of 3 (Three) days concluding on 10th of August, 2025, unless earlier terminated in accordance with this Agreement. (6.2) Termination by Either Party- Either Party may terminate this Agreement upon [5] days’ written notice to the other Party, with or without cause. In case of termination, Party 2 shall pay Party 1 for all Products/Services delivered up to the termination date. (6.3) Termination for Breach- Either Party may terminate this Agreement immediately if the other Party commits a material breach of any of its obligations under this Agreement, and fails to cure such breach within [1] day after receiving written notice of the breach.",

  " (7). Confidentiality: Each Party agrees to maintain the confidentiality of the other Party’s Confidential Information during the term of this Agreement and for 2 (Two) years following its termination. The Parties shall not disclose such Confidential Information to any third party without the prior written consent of the disclosing Party, except where required by law.The confidentiality obligations shall not apply to information that - Was publicly available at the time of disclosure, or becomes publicly available without any breach of this Agreement. - Was rightfully received from a third party without an obligation of confidentiality. - Is independently developed by the receiving Party without reference to the disclosing Party's Confidential Information.",

" (8.) Intellectual Property Rights: (8.1) Ownership of Intellectual Property- Any intellectual property (IP) created during the course of providing the Products/Services under this Agreement, including but not limited to patents, copyrights, trademarks, designs, and trade secrets, shall remain the sole and exclusive property of Party 1, unless otherwise agreed in writing. License to Use: Party 1 grants Party 2 a non-exclusive, non-transferable, and revocable license to use any of Party 1's intellectual property provided under this Agreement solely for the purpose of using the Products/Services as intended during the applicability and enforceability tenure of this “Agreement”. (8.2) No Transfer of IP: Except as expressly provided herein, no intellectual property rights are transferred under this Agreement, and Party 2 shall not attempt to use, copy, reproduce, or distribute Party 1’s intellectual property without prior written consent.",

" (9.) Indemnity and Liability: (9.1) Indemnification by Party 1: Party 1 agrees to indemnify, defend, and hold harmless Party 2 against any losses, damages, claims, or expenses (including legal fees) arising from Party 1’s breach of this Agreement, negligence, or infringement of third-party rights (including intellectual property rights). (9.2) Indemnification by Party 2: Party 2 agrees to indemnify, defend, and hold harmless Party 1 against any losses, damages, claims, or expenses (including legal fees) arising from Party 2’s misuse of the Products/Services or breach of this Agreement. (9.3) Limitation of Liability: In no event shall either Party be liable to the other Party for any indirect, incidental, or consequential damages arising out of this Agreement, including loss of profits or business interruption. ",

" (10.) Force Majeure: Neither Party shall be held liable for any failure or delay in the performance of its obligations under this Agreement due to causes beyond its reasonable control, including but not limited to natural disasters, acts of terrorism, war, governmental actions, or labour disputes.",

" (11.) Dispute Resolution: (11.1) Amicable Settlement: In the event of any dispute or disagreement arising out of or relating to this Agreement, the Parties agree to attempt to resolve the dispute amicably through mutual negotiations within [21]  days. (11.2) Arbitration: If the dispute cannot be resolved amicably, the Parties agree to submit the dispute to binding arbitration in accordance with the Indian Arbitration and Conciliation Act, 1996. The place of arbitration shall be Kolkata, West Bengal, India, and the arbitration shall be conducted in English.", 

" (12.) Governing Law: This Agreement shall be governed by, and construed in accordance with, the laws of India. Any legal proceedings arising out of this Agreement shall be subject to the exclusive jurisdiction of the courts located in Kolkata, West Bengal, India.",

" (13.) Miscellaneous: (13.1) Amendments- This Agreement may only be amended in writing, signed by authorized representatives of both Parties. (13.2) Entire Agreement- This Agreement, along with any schedules or exhibits attached hereto, constitutes the entire understanding between the Parties and supersedes all prior agreements or understandings, whether oral or written. (13.3) Severability- If any provision of this Agreement is found to be invalid or unenforceable by a court of competent jurisdiction, the remainder of the Agreement shall remain in full force and effect. ", 

"IN WITNESS WHEREOF, the Parties hereto have executed this Commercial Agreement on the day and year first above written"

];

const [currentSlide, setCurrentSlide] = useState(0);




  useEffect(() => {
    if (!location.state) navigate("/clients");
    else setCompany(location.state);
  }, [location, navigate]);

  useEffect(() => {
    if (!company || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const ratio = window.devicePixelRatio || 1;
    canvas.width = 300 * ratio;
    canvas.height = 100 * ratio;
    canvas.style.width = "300px";
    canvas.style.height = "100px";

    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;

    ctxRef.current = ctx;
  }, [company]);

  const startDraw = (e) => {
    const pos = getCoordinates(e);
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(pos.x, pos.y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const pos = getCoordinates(e);
    ctxRef.current.lineTo(pos.x, pos.y);
    ctxRef.current.stroke();
  };

  const endDraw = () => {
    ctxRef.current.closePath();
    setIsDrawing(false);
    const dataURL = canvasRef.current.toDataURL("image/png");
    setDigitalSignature(dataURL);
  };

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.nativeEvent.offsetX,
        y: e.nativeEvent.offsetY,
      };
    }
  };

  const clearCanvas = () => {
    ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setDigitalSignature("");
  };


const handleScanUpload = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const validTypes = ["image/jpeg", "image/png", "image/jpg"];
  const maxSize = 80 * 1024; // 80 KB

  // Validate type
  if (!validTypes.includes(file.type)) {
    setErrorscan("Invalid file type. Only JPG, JPEG, and PNG are allowed.");
    setScanSignature(null);
    return;
  }

  // Validate size
  if (file.size > maxSize) {
    setErrorscan("File size exceeds 80KB. Please upload a smaller image.");
    setScanSignature(null);
    return;
  }

  // Read image if valid
  const reader = new FileReader();
  reader.onloadend = () => {
    setScanSignature(reader.result);
    setErrorscan(""); // Clear previous errors
  };
  reader.readAsDataURL(file);
};


  const handleSubmit = async () => {
  setError("");

  if (!agreed) {
    setError("❌ Please check the 'I agree' checkbox.");
    return;
  }

  const canvas = canvasRef.current;
  const blankCanvas = document.createElement("canvas");
  blankCanvas.width = canvas.width;
  blankCanvas.height = canvas.height;

  const drewSomething = canvas.toDataURL() !== blankCanvas.toDataURL();

  // Either scanned or drawn signature must be provided
  if (!scanSignature && !drewSomething) {
    setError("❌ Please upload a scanned signature OR draw your digital signature.");
    return;
  }

  // Capture drawn signature if present
  const sigDataURL = drewSomething ? canvas.toDataURL("image/png") : "";

  try {
    const docRef = doc(db, "companies", company.uid);
    await updateDoc(docRef, {
      digitalSignature: sigDataURL,
      scanSignature: scanSignature || "",
      agreed: true,
      pdfStatus: "pending",
      signedAt: new Date().toISOString(),
    });

    setModal({
      show: true,
      message: "✅ Submitted successfully!",
      type: "success",
    });

    setTimeout(() => {
      navigate("/clients/dashboard", {
        state: {
          ...company,
          digitalSignature: sigDataURL,
          scanSignature,
          agreed: true,
        },
      });
    }, 1500);
  } catch (err) {
    console.error(err);
    setModal({
      show: true,
      message: "❌ Failed to submit. Try again.",
      type: "error",
    });
  }
};


  if (!company) return null;

  return (
    <div style={styles.container}>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div style={styles.card}> 

          <button onClick={() => navigate("/clients/dashboard", { state: company })} style={styles.backButton}>
            <i className="fas fa-arrow-left"></i> Back
          </button>

        <h2 style={styles.heading}>
          <i className="fas fa-file-signature" style={{ marginRight: 10 }}></i>
          Caravan Event Organisers – Agreement Form
        </h2>
        <p style={styles.tagline}>Your celebration, our dedication. ❤️</p>

      {/* Agreement Section with Slide Swap */}
<div style={styles.carouselSection}>
 <i
      className="fas fa-chevron-left"
      style={styles.arrow}
      onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
    ></i>

  <div style={styles.carouselWrapper}>
  
    <div style={styles.slideBox}>
      <p style={styles.slideText}>{slides[currentSlide]}</p>
    </div>

  </div>

 <i
      className="fas fa-chevron-right"
      style={styles.arrow}
      onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
    ></i>

</div>



        <div style={styles.section}>
          <p style={styles.sectionText}>
            Please agree to the checkbox and provide either your scanned or drawn digital signature to proceed.
          </p>
        </div>

        {/* I AGREE CHECKBOX */}
        <div style={styles.checkboxArea}>
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <label htmlFor="agree" style={styles.checkboxLabel}>
            I agree to the terms and conditions
          </label>
        </div>

      {/* Upload Signature */}
<div style={styles.section}>
  <p><i className="fas fa-image"></i> Upload Scanned Signature (max file size - 80KB, jpg/jpeg/png supported only) :</p>
  <input type="file" accept="image/*" onChange={handleScanUpload} />
{errorscan && <p style={{ color: "red", fontWeight: "bold" }}>{errorscan}</p>}


  {/* Loader while uploading */}
  {loadingScan && (
    <div style={styles.loader}>
      <i className="fas fa-spinner fa-spin" style={{ fontSize: "20px", color: "#d32f2f" }}></i>
      <p style={{ fontSize: "14px", color: "gray" }}>Uploading...</p>
    </div>
  )}

  {/* Show image after upload */}
  {!loadingScan && scanSignature && (
    <img src={scanSignature} alt="Scan" style={styles.signaturePreview} />
  )}
</div>

 <p> OR </p>

        {/* Draw Signature */}
        <div style={styles.section}>
          <p><i className="fas fa-pen-nib"></i> Draw Digital Signature:</p>
          <canvas
            ref={canvasRef}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
            style={styles.canvas}
          />
          <div>
            <button onClick={clearCanvas} style={styles.clearButton}>
              <i className="fas fa-eraser"></i> Clear
            </button>
          </div>
          {digitalSignature && (
            <div>
              <strong>Preview:</strong><br />
              <img src={digitalSignature} alt="Digital" style={styles.signaturePreview} />
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Buttons */}
        <div style={{ marginTop: "20px" }}>
        <button
  onClick={handleSubmit}
  disabled={
    !agreed || (!scanSignature && !digitalSignature)
  }
  style={{
    ...styles.submitButton,
    backgroundColor:
      !agreed || (!scanSignature && !digitalSignature)
        ? "#ccc"
        : "#d32f2f",
    cursor:
      !agreed || (!scanSignature && !digitalSignature)
        ? "not-allowed"
        : "pointer",
  }}
>
  <i className="fas fa-check-circle"></i> Submit Agreement
</button>
        
        </div>
      </div>

      {/* Modal Popup */}
      {modal.show && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalBox}>
            <p style={{ ...styles.modalText, color: modal.type === "success" ? "green" : "red" }}>
              {modal.message}
            </p>
            <button style={styles.modalButton} onClick={() => setModal({ ...modal, show: false })}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}





const styles = {

  signaturePreview: {
  marginTop: "10px",
  height: "80px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  padding: "4px",
  background: "#fff",
},

loader: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "10px",
},


carouselSection: {
  backgroundColor: "#fff",
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "1rem",
  margin: "2rem 0",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
},
carouselWrapper: {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1rem",
},
arrow: {
  fontSize: "1.5rem",
  color: "#d32f2f",
  cursor: "pointer",
  padding: "0.5rem",
},
slideBox: {
  flex: 1,
  padding: "1rem",
  backgroundColor: "#f8f8f8",
  borderRadius: "8px",
  textAlign: "center",
  transition: "all 0.3s ease-in-out",
},
slideText: {
  fontSize: "16px",
  color: "#333",
  fontWeight: 500,
},

  container: {
    fontFamily: "'Poppins', sans-serif",

    backgroundColor: "#f7f7f7",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "2rem",
    maxWidth: "100%",
    width: "100%",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    color: "#d32f2f",
    fontWeight: "600",
    marginBottom: "5px",
  },
  tagline: {
    fontSize: "14px",
    color: "gray",
    marginBottom: "20px",
  },
  section: {
    marginBottom: "20px",
        color: "red",
  },
  sectionText: {
    fontSize: "16px",
    color: "red",
  },
  checkboxArea: {
    marginBottom: "20px",
    textAlign: "left",
  },
  checkboxLabel: {
    marginLeft: "10px",
    fontSize: "15px",
  },
  canvas: {
    border: "2px dashed #ccc",
    backgroundColor: "#fff",
    borderRadius: "6px",
    touchAction: "none",
    width: "100%",
    height: "100px",
  },
  clearButton: {
    marginTop: "10px",
    backgroundColor: "#999",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  signaturePreview: {
    marginTop: "10px",
    height: "80px",
    objectFit: "contain",
  },
  submitButton: {
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    transition: "0.3s",
  },
  backButton: {
    marginTop: "10px",
    marginLeft: "10px",
    padding: "10px 20px",
    backgroundColor: "#777",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
  },
  error: {
    color: "#d32f2f",
    marginBottom: "10px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    textAlign: "center",
    minWidth: "300px",
  },
  modalText: {
    fontSize: "16px",
    marginBottom: "10px",
  },
  modalButton: {
    padding: "6px 16px",
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
