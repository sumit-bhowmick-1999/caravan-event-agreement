import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase"; // Make sure this is correctly set up
import jsPDF from "jspdf";
import sealImage from "../assets/caravan_sign.jpg";


export default function ClientPDF() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const company = state || {};

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const convertToIST = (timestamp) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(date);
  };

  const [yourStaticImage, setYourStaticImage] = useState(null);

useEffect(() => {
  const loadImage = async () => {
    const response = await fetch(sealImage);
    const blob = await response.blob();
    const reader = new FileReader();
    reader.onloadend = () => {
      setYourStaticImage(reader.result);
    };
    reader.readAsDataURL(blob);
  };

  loadImage();
}, []);



  // 🔐 Authenticate user and match UID
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      if (authUser) {
        setUser(authUser);
        setLoading(false);
      } else {
        navigate("/clients");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // ⛔ If authenticated but UID doesn't match company
  useEffect(() => {
    if (user && company && user.uid !== company.uid) {
      navigate("/unauthorized"); // create this route/page if needed
    }
  }, [user, company, navigate]);


const handleDownloadPDF = async () => {
  const doc = new jsPDF("p", "mm", "a4");
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const maxWidth = pageWidth - margin * 2;
  let currentY = 20;

 const legalText = `

This Commercial Agreement ("Agreement") is made and entered into on this "${convertToIST(company.signedAt)}", by and between:

“CARAVAN EVENTS” a registered LLP under the Limited Liability Partnership Act,2008, situated and based out of Kolkata, West Bengal, India with it’s registered address situated at 183, Migc, Jodhpur Gardens, beside Honda Showroom, Kolkata-700045 and herein represented by it’s Partner/signatory, i.e.  Arghya De hereinafter referred to as  PARTY 1. 
  AND "${company.company_name}" a "${company.type}" form of business, situated and based out of "${company.address}" and here in represented by its Owner as PARTY 2.

(1.) Definitions and Interpretation: 
For the purposes of this Agreement, the following terms shall have the meanings set out below:
(1.1) "Products": The tangible goods/ items/ services  to be sold and supplied by Party No. 2 to Party No. 1 and to it’s external stakeholders . 
(1.2)	“Confidential Information": Any information that is disclosed by one Party to the other Party during the course of this Agreement, including but not limited to trade secrets, customer lists, pricing strategies, intellectual property, and business plans, which is either marked as confidential or would reasonably be understood to be confidential in nature.
(1.3)	Output of Business in lieu of PARTY 2: Any business conducted/operated and the output arising out of (in lieu of monetary considerations) it is not guaranteed and limited to any internal or external control of PARTY 2, here. PARTY 1 does not and will not take any sole responsibility in conducting the operation of the respective stall/business here through the course/tenure of the EVENT as has been mentioned within the tenure of days, herein. 
(1.4)	EVENT: The term herein represents the following of circumstances as and has been decided herein by PARTY 1 through the tenure of 24th of September, 2025 - 2nd of October, 2025. 


(2.) Purpose of the Agreement:
This Agreement is entered into for the purpose of defining the commercial relationship between the Parties in relation to the provision and receipt of [Products/Services], as outlined in this Agreement. Party 1 agrees to provide Party 2 with the Products/Services, and Party 2 agrees to facilitate the Products/Services to it’s external stakeholders from Party 1 in accordance with the terms of this Agreement. Further it is to be noted here that similar forms of business arising out in the EVENT mentioned herein shall and will be allowed and can co-exist. 

\n\n\n\n\n

(3.) Scope of Work and Deliverables:
(3.1) Services Provided: 
In through the course of Event on the mentioned dates herein, “CARAVN EVENTS”, i.e. PARTY 1, will and shall provide the following: (CCTV, Security professionals)
Party 2 agrees to deliver the following Products/Services here through the course of this “Event”:
Product(s): The following are the products/deliverables as can be termed herein within the scope of this agreement: "${company.services}"
Both Parties agree that any amendments to the Products/Services, including modifications, additional work, or variations, shall be mutually agreed upon and shall be incorporated as amendments to this Agreement, if required. 

(4.) Payment Terms:
(4.1) Payment Method-
Payment for the Products/Services shall be made by Party 2 to Party 1 via [e.g., bank transfer, cheque, demand draft, etc.] to the following bank account:
Bank Name: Punjab National Bank
Account Number: 0079208700001110
IFSC Code: PUNB0007920
Beneficiary Name: [Caravan Event Management]
(4.2) Payment Schedule:
Payments shall be made in accordance with the following terms:
Advance Payment: An advance payment shall be paid by Party 2 on the day of signing this Agreement. It is to be noted and mutually agreed herein that any consideration paid in terms of “Advance payment” shall and will not be refunded, at any circumstance. 
Installments Payments: The remaining amount shall be paid on or before 10 (Ten) working days, or as may be conveyed by PARTY 1 to Party 2 here, from the date of commencement of the “Event”. 
(4.3) Taxes:
All payments under this Agreement are exclusive of any applicable taxes, if any (including Goods and Services Tax, or GST) which shall be paid by Party 2 in addition to the agreed amounts, as per applicable laws in India.

(5.) Term and Termination:
(5.1) Term-
This Agreement shall commence from 24th of September, 2025 - 2nd of October, 2025, unless earlier terminated in accordance with this Agreement.
(5.2) Termination by Either Party-
Either Party may terminate this Agreement upon [5] days’ written notice to the other Party, with or without cause. In case of termination, Party 2 shall pay Party 1 for all Products/Services delivered up to the termination date.
(5.3) Termination for Breach-
Either Party may terminate this Agreement immediately if the other Party commits a material breach of any of its obligations under this Agreement, and fails to cure such breach within [1] day after receiving written notice of the breach.

(6.) Confidentiality: 
Each Party agrees to maintain the confidentiality of the other Party’s Confidential Information during the term of this Agreement and for 2 (Two) years following its termination. The Parties shall not disclose such Confidential Information to any third party without the prior written consent of the disclosing Party, except where required by law.
The confidentiality obligations shall not apply to information that:
- Was publicly available at the time of disclosure, or becomes publicly available without any breach of this Agreement.
- Was rightfully received from a third party without an obligation of confidentiality.
- Is independently developed by the receiving Party without reference to the disclosing Party's Confidential Information.

(7.) Intellectual Property Rights:
(7.1) Ownership of Intellectual Property:
- Any intellectual property (IP) created during the course of providing the Products/Services under this Agreement, including but not limited to patents, copyrights, trademarks, designs, and trade secrets, shall remain the sole and exclusive property of Party 1, unless otherwise agreed in writing.
License to Use: Party 1 grants Party 2 a non-exclusive, non-transferable, and revocable license to use any of Party 1's intellectual property provided under this Agreement solely for the purpose of using the Products/Services as intended during the applicability and enforceability tenure of this “Agreement”. 
(7.2) No Transfer of IP:
Except as expressly provided herein, no intellectual property rights are transferred under this Agreement, and Party 2 shall not attempt to use, copy, reproduce, or distribute Party 1’s intellectual property without prior written consent.

(8.) Indemnity and Liability:
(8.1) Indemnification by Party 1-
Party 1 agrees to indemnify, defend, and hold harmless Party 2 against any losses, damages, claims, or expenses (including legal fees) arising from Party 1’s breach of this Agreement, negligence, or infringement of third-party rights (including intellectual property rights).
(8.2) Indemnification by Party 2-
Party 2 agrees to indemnify, defend, and hold harmless Party 1 against any losses, damages, claims, or expenses (including legal fees) arising from Party 2’s misuse of the Products/Services or breach of this Agreement.
(8.3) Limitation of Liability-
In no event shall either Party be liable to the other Party for any indirect, incidental, or consequential damages arising out of this Agreement, including loss of profits or business interruption.

(9.) Force Majeure:
Neither Party shall be held liable for any failure or delay in the performance of its obligations under this Agreement due to causes beyond its reasonable control, including but not limited to natural disasters, acts of terrorism, war, governmental actions, or labour disputes.

(10.) Dispute Resolution: 
(10.1) Amicable Settlement-
In the event of any dispute or disagreement arising out of or relating to this Agreement, the Parties agree to attempt to resolve the dispute amicably through mutual negotiations within [21]  days.
(10.2) Arbitration-
If the dispute cannot be resolved amicably, the Parties agree to submit the dispute to binding arbitration in accordance with the Indian Arbitration and Conciliation Act, 1996. The place of arbitration shall be Kolkata, West Bengal, India, and the arbitration shall be conducted in English.

(11.) Governing Law
This Agreement shall be governed by, and construed in accordance with, the laws of India. Any legal proceedings arising out of this Agreement shall be subject to the exclusive jurisdiction of the courts located in Kolkata, West Bengal, India.

(12.) Miscellaneous
(12.1) Amendments-
This Agreement may only be amended in writing, signed by authorized representatives of both Parties.
(12.2) Entire Agreement-
This Agreement, along with any schedules or exhibits attached hereto, constitutes the entire understanding between the Parties and supersedes all prior agreements or understandings, whether oral or written.
(12.3) Severability-
If any provision of this Agreement is found to be invalid or unenforceable by a court of competent jurisdiction, the remainder of the Agreement shall remain in full force and effect.

IN WITNESS WHEREOF, the Parties hereto have executed this Commercial Agreement on the day and year first above written.

  `;

  // 🛠 Helper to convert image path to base64
  const loadImageAsBase64 = async (url) => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  // 🖊️ Legal text and formatting
  doc.setFont("Times", "Bold");
  doc.setFontSize(14);
  doc.text("Caravan Event Management – Legal Agreement Summary", margin, currentY);
  currentY += 10;

  doc.setFont("Times", "Normal");
  doc.setFontSize(11);
  const wrappedText = doc.splitTextToSize(legalText, maxWidth);
  const lineHeight = 6;

  wrappedText.forEach((line) => {
    if (currentY + lineHeight > pageHeight - 20) {
      doc.addPage();
      currentY = 20;
    }
    doc.text(line, margin, currentY);
    currentY += lineHeight;
  });

  // 📸 Signature row handler
  const addSignatureImageRow = (signatures) => {
    const imageWidth = 50;
    const imageHeight = 30;
    const gap = 20;
    const startX = 20;

    if (currentY + imageHeight + 15 > pageHeight - 20) {
      doc.addPage();
      currentY = 20;
    }

    signatures.forEach((sig, index) => {
      const x = startX + index * (imageWidth + gap);
      doc.setFontSize(10);
      doc.text(sig.title, x + imageWidth / 2, currentY, { align: "center" });

      try {
        if (sig.base64 && sig.base64.startsWith("data:image")) {
          doc.addImage(sig.base64, "PNG", x, currentY + 5, imageWidth, imageHeight);
        }
      } catch (err) {
        console.warn(`Image load failed for ${sig.title}:`, err);
      }
    });

    currentY += imageHeight + 20;
  };

  // ✅ Prepare all signatures
  const signaturesToShow = [];

  // Convert and push digital signature
  if (company.digitalSignature) {
    const digitalSig = company.digitalSignature.startsWith("data:image")
      ? company.digitalSignature
      : await loadImageAsBase64(company.digitalSignature);

    signaturesToShow.push({
      title: "Client Digital Signature",
      base64: digitalSig,
    });
  }

  // Convert and push scanned signature
  if (company.scanSignature) {
    const scanSig = company.scanSignature.startsWith("data:image")
      ? company.scanSignature
      : await loadImageAsBase64(company.scanSignature);

    signaturesToShow.push({
      title: "Client Scanned Signature",
      base64: scanSig,
    });
  }

  // Add company seal (already loaded from yourStaticImage)
  if (yourStaticImage) {
    signaturesToShow.push({
      title: "Company Signature",
      base64: yourStaticImage,
    });
  }

  // ➕ Draw all signatures
  addSignatureImageRow(signaturesToShow);

  // 💾 Save the final PDF
  doc.save(`${company.company_name}_Legal_Agreement.pdf`);
};


  if (loading) return <div>Loading...</div>;
  if (!user || !company) return null;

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
          <i className="fas fa-file-pdf" style={{ marginRight: 10 }}></i>
          Agreement Preview – Caravan Event Management
        </h2>
        <p style={styles.subtext}>Your celebration, our dedication </p>

        {company.pdfStatus === "completed" ? (
          <>
            <div style={styles.agreementBox}>              
              <p> <span style={{ color: "red", fontWeight: "bold" }}> ✅ Access Granted: </span>
You have been granted permission by the administrator to <span style={{ color: "red", fontWeight: "bold" }}> access, download, and view</span> your legal agreement document. Please review the document carefully and retain a copy for your records. </p>
            </div>

            <div style={styles.signatureRow}>
              {company.scanSignature && (
                <div style={styles.signatureCol}>
                  <p><i className="fas fa-image"></i> Scanned Signature</p>
                  <img src={company.scanSignature} alt="Scanned" style={styles.signatureImg} />
                </div>
              )}
              {company.digitalSignature && (
                <div style={styles.signatureCol}>
                  <p><i className="fas fa-pen-nib"></i> Digital Signature</p>
                  <img src={company.digitalSignature} alt="Digital" style={styles.signatureImg} />
                </div>
              )}
              
<div style={styles.signatureCol}>
  <p><i className="fas fa-stamp"></i> Company Seal</p>
  <img src={sealImage} alt="Stamp" style={styles.signatureImg} />
</div>

            </div>

            <div style={styles.buttonGroup}>
              <button onClick={handleDownloadPDF} style={styles.downloadBtn}>
                <i className="fas fa-download"></i> Download as PDF
              </button>
              <button
                onClick={() => navigate("/clients/dashboard", { state: company })}
                style={styles.backBtn}
              >
                <i className="fas fa-arrow-left"></i> Back to Dashboard
              </button>
            </div>
          </>
        ) : (
          <div style={styles.pendingBox}>
            <p style={{ color: "#d32f2f", fontWeight: "bold" }}>
              ❗ PDF will be available once agreement is marked as completed.
            </p>
            <button
              onClick={() => navigate("/clients/dashboard", { state: company })}
              style={styles.backBtn}
            >
              <i className="fas fa-arrow-left"></i> Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    fontFamily: "'Poppins', sans-serif",
    padding: "0.5rem",
    backgroundColor: "#f3f3f3",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "0.5rem",
    borderRadius: "12px",
    maxWidth: "100%",
    width: "100%",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    color: "#d32f2f",
    fontWeight: "600",
    fontSize: "24px",
    marginBottom: "0.3rem",
  },
  subtext: {
    color: "gray",
    fontSize: "14px",
    marginBottom: "1.5rem",
  },
  infoBlock: {
    textAlign: "left",
    lineHeight: "1.8",
    fontSize: "15px",
    color: "#333",
    marginBottom: "2rem",
  },
  agreementBox: {
    textAlign: "left",
    fontSize: "15px",
    color: "#444",
    background: "#fafafa",
    padding: "1rem",
    borderRadius: "8px",
    marginBottom: "2rem",
    width: "100%"
  },
  signatureRow: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: "1rem",
    marginBottom: "2rem",
  },
  signatureCol: {
    textAlign: "center",
  },
  signatureImg: {
    marginTop: "0.5rem",
    height: "100px",
    objectFit: "contain",
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "5px",
    backgroundColor: "#fff",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    flexWrap: "wrap",
  },
  downloadBtn: {
    padding: "10px 20px",
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  backBtn: {
    padding: "10px 20px",
    backgroundColor: "#777",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  pendingBox: {
    marginTop: "2rem",
    padding: "1rem",
    background: "#fff3f3",
    borderRadius: "8px",
  },
};
