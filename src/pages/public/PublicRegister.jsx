import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { publicRegister } from "../../utils/api.js";

const SECRET_KEY = "rpsf2026";

const initialForm = {
  photo: null,
  photoPreview: "",
  rollNumber: "",
  rank: "",
  battalion: "",
  employeeNumber: "",
  nameEnglish: "",
  nameHindi: "",
  fatherNameEnglish: "",
  fatherNameHindi: "",
  motherNameEnglish: "",
  motherNameHindi: "",
  dateOfBirth: "",
  dateOfEnlistment: "",
  dateOfAppointment: "",
  presentPosting: "",
  permanentPosting: "",
  aadharNumber: "",
  panNumber: "",
  mobileNumber: "",
  mobileWhatsapp: "",
  alternateMobile: "",
  alternateWhatsapp: "",
  guardianContact: "",
  guardianName: "",
  guardianRelation: "",
  emergencyContact: "",
  emergencyName: "",
  emergencyRelation: "",
  email: "",
  zone: "",
  nearestStation: "",
  identificationMark1: "",
  identificationMark2: "",
  religion: "",
  category: "",
  caste: "",
  allotedCategory: "",
  bloodGroup: "",
  educationalQualification: "",
  professionalKnowledge: "",
  vocationalTraining: "",
  expSwimming: false,
  expCycling: false,
  expMotorcycle: false,
  expCar: false,
  expDrivingLicense: false,
  languageKnown: "",
  examLanguage: "",
  height: "",
  weight: "",
  presentAddress: "",
  presentPinCode: "",
  permanentAddress: "",
  permanentPinCode: "",
  state: "",
  maritalStatus: "",
  spouseName: "",
  childrenName: "",
  nominee: "",
  previousEmployment: "",
  bankName: "",
  bankAccountNo: "",
  bankIFSC: "",
  bankMICR: "",
  bankBranchAddress: "",
  medicalHistory: "",
  medicalPlace: "",
  foodVeg: false,
  foodNonVeg: false,
  foodEgg: false,
  foodFish: false,
  foodChicken: false,
  foodMutton: false,
  shirtSize: "",
  trouserSize: "",
  shoesSize: "",
  slipperSize: "",
  dateOfReporting: "",
  diaryEntryNo: "",
  reportingTime: "",
  anyOther: "",
  declarationAccepted: false,
};

export default function PublicRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [keyValid] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("key") === SECRET_KEY;
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (JPG, PNG, WEBP)");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setForm({ ...form, photo: file, photoPreview: event.target.result });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemovePhoto = () => {
    setForm({ ...form, photo: null, photoPreview: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nameEnglish || !form.mobileNumber) {
      alert("Name (English) and Mobile Number are required");
      return;
    }

    if (!form.declarationAccepted) {
      alert("Please accept the Declaration / Undertaking before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = { ...form };
      delete payload.photo;
      payload.photo = form.photoPreview;

      await publicRegister(payload);
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      alert("❌ " + (err.message || "Failed to submit"));
    } finally {
      setSubmitting(false);
    }
  };

  // Auto redirect to home after 5 sec on success
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted, navigate]);

  // ============ INVALID KEY ============
  if (!keyValid) {
    return (
      <div className="public-register-wrapper">
        <style>{`
          .public-register-wrapper {
            min-height: 100vh;
            background: var(--dark-bg);
            padding: 40px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .public-register-card {
            max-width: 480px;
            margin: 0 auto;
            padding: 50px 40px;
            background: linear-gradient(135deg, rgba(139,0,0,0.2), rgba(212,175,55,0.05));
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
          }
          .invalid-icon {
            font-size: 80px;
            display: inline-block;
            margin-bottom: 16px;
            animation: shake 0.8s ease;
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            15% { transform: translateX(-12px) rotate(-5deg); }
            30% { transform: translateX(12px) rotate(5deg); }
            45% { transform: translateX(-10px) rotate(-3deg); }
            60% { transform: translateX(10px) rotate(3deg); }
            75% { transform: translateX(-4px); }
          }
          .public-register-card h2 {
            color: var(--gold);
            font-family: 'Rajdhani', sans-serif;
            font-size: 26px;
            letter-spacing: 2px;
            margin: 12px 0 16px;
            text-transform: uppercase;
            font-weight: 800;
          }
          .public-register-card p {
            color: rgba(255, 255, 255, 0.75);
            font-size: 15px;
            line-height: 1.8;
          }
        `}</style>

        <div className="public-register-card invalid">
          <div className="invalid-icon">🔒</div>
          <h2>Invalid Link</h2>
          <p>
            This registration link is invalid or has expired.
            <br />
            Please contact RPSF admin for a valid link.
          </p>
        </div>
      </div>
    );
  }

   // ============ SUCCESS ============
  if (submitted) {
    return (
      <div className="public-register-wrapper">
        <style>{`
          .public-register-wrapper {
            min-height: 100vh;
            background: var(--dark-bg);
            padding: 40px 20px 60px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .public-register-card {
            max-width: 520px;
            margin: 0 auto;
            padding: 50px 40px;
            background: linear-gradient(135deg, rgba(139,0,0,0.15), rgba(212,175,55,0.05));
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 20px;
            text-align: center;
            animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          }
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.7) translateY(30px); }
            60% { opacity: 1; transform: scale(1.03) translateY(-5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .success-icon {
            font-size: 80px;
            display: inline-block;
            margin-bottom: 16px;
            animation: bounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
          }
          @keyframes bounceIn {
            0% { opacity: 0; transform: scale(0.3) rotate(-20deg); }
            50% { opacity: 1; transform: scale(1.2) rotate(10deg); }
            70% { transform: scale(0.95) rotate(-5deg); }
            100% { opacity: 1; transform: scale(1) rotate(0); }
          }
          .public-register-card h2 {
            color: var(--gold);
            font-family: 'Rajdhani', sans-serif;
            font-size: 28px;
            letter-spacing: 3px;
            margin: 12px 0 20px;
            text-transform: uppercase;
            font-weight: 800;
          }
          .public-register-card p {
            color: rgba(255, 255, 255, 0.85);
            font-size: 15px;
            line-height: 1.8;
            margin: 10px 0;
          }
          .public-register-card strong { color: var(--gold); }
          .public-register-card .muted {
            color: rgba(255, 255, 255, 0.6);
            font-size: 14px;
          }
          .public-register-card .redirect-note {
            color: rgba(212, 175, 55, 0.8);
            font-size: 13px;
            margin-top: 24px;
            letter-spacing: 1px;
            font-style: italic;
          }
          .public-register-card .progress-bar {
            width: 100%;
            height: 4px;
            background: rgba(212, 175, 55, 0.15);
            border-radius: 4px;
            margin-top: 12px;
            overflow: hidden;
          }
          .public-register-card .progress-bar span {
            display: block;
            height: 100%;
            background: linear-gradient(90deg, var(--maroon-light), var(--gold));
            animation: progressFill 5s linear forwards;
          }
          @keyframes progressFill {
            from { width: 0%; }
            to { width: 100%; }
          }
          .public-btn-primary {
            padding: 14px 40px;
            background: linear-gradient(135deg, var(--maroon), var(--maroon-light));
            color: var(--gold);
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 10px;
            font-weight: 700;
            font-size: 14px;
            letter-spacing: 1px;
            cursor: pointer;
            transition: all 0.3s;
            font-family: 'Outfit', sans-serif;
            margin-top: 24px;
          }
          .public-btn-primary:hover {
            background: linear-gradient(135deg, var(--gold-dark), var(--gold));
            color: var(--dark-bg);
            box-shadow: 0 10px 30px rgba(212, 175, 55, 0.5);
            transform: translateY(-3px);
          }
        `}</style>

        <div className="public-register-card success">
          <div className="success-icon">✅</div>
          <h2>Registration Successful</h2>
          <p>
            Thank you <strong>{form.nameEnglish || "Candidate"}</strong>!
          </p>
          <p className="muted">
            Your registration has been submitted successfully.
            <br />
            Please wait for admin verification.
            <br />
            You will be notified once your account is approved.
          </p>
          <p className="redirect-note">
            Redirecting to home in 5 seconds...
          </p>
          <div className="progress-bar">
            <span />
          </div>
          <button
            className="public-btn-primary"
            onClick={() => navigate("/")}
          >
            Go to Home Now
          </button>
        </div>
      </div>
    );
  }

  // ============ FORM ============
  return (
    <div className="public-register-wrapper">
      <div className="public-register-header">
        <img src="/rpsf-logo.jpg" alt="RPSF" className="public-register-logo" />
        <h1>RPSF Registration Form</h1>
        <p>RPSF TRAINING CENTER RAJAHI CAMP GORAKHPUR</p>
        <p className="motto">तपसा शौर्यसन्धानम्</p>
      </div>

      <form onSubmit={handleSubmit} className="bio-form public-form">
        {/* ============ PHOTO ============ */}
        <div className="bio-section photo-upload-section">
          <h3>Candidate Photo</h3>
          <div className="photo-upload-wrap">
            {form.photoPreview ? (
              <div className="photo-preview-box">
                <img
                  src={form.photoPreview}
                  alt="Candidate"
                  className="photo-preview"
                />
                <button
                  type="button"
                  className="photo-remove-btn"
                  onClick={handleRemovePhoto}
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="photo-dropzone">
                <div className="photo-drop-icon">PHOTO</div>
                <span className="photo-drop-text">Click to Upload Photo</span>
                <small>JPG, PNG, WEBP — Max 2MB</small>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  hidden
                />
              </label>
            )}
            <div className="photo-info">
              <p>
                <strong>Photo Guidelines</strong>
              </p>
              <ul>
                <li>Passport size photo (35mm × 45mm)</li>
                <li>Recent, clear, front-facing</li>
                <li>Plain / light background</li>
                <li>Max file size: 2MB</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ============ IDENTITY ============ */}
        <div className="bio-section">
          <h3>Identity</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>1. UIN / PF No.</label>
              <input
                name="rollNumber"
                value={form.rollNumber}
                onChange={handleChange}
                placeholder="Enter roll number"
              />
            </div>
            <div className="form-field">
              <label>2. Designation / Rank</label>
              <input
                name="rank"
                value={form.rank}
                onChange={handleChange}
                placeholder="Enter designation or rank"
              />
            </div>
            <div className="form-field">
              <label>RPSF Battalion</label>
              <input
                name="battalion"
                value={form.battalion}
                onChange={handleChange}
                placeholder="Enter RPSF battalion"
              />
            </div>
            <div className="form-field">
              <label>Employee Number</label>
              <input
                name="employeeNumber"
                value={form.employeeNumber}
                onChange={handleChange}
                placeholder="Enter employee number"
              />
            </div>
          </div>
        </div>

        {/* ============ NAME & PARENTS ============ */}
        <div className="bio-section">
          <h3>Name &amp; Parents</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>3. Name — In English *</label>
              <input
                name="nameEnglish"
                value={form.nameEnglish}
                onChange={handleChange}
                placeholder="Full name in English"
                required
              />
            </div>
            <div className="form-field">
              <label>4. Name in Hindi</label>
              <input
                name="nameHindi"
                value={form.nameHindi}
                onChange={handleChange}
                placeholder="Enter name in Hindi"
              />
            </div>
            <div className="form-field">
              <label>5. Father's Name — English</label>
              <input
                name="fatherNameEnglish"
                value={form.fatherNameEnglish}
                onChange={handleChange}
                placeholder="Father's name"
              />
            </div>
            <div className="form-field">
              <label>6. Father's Name in Hindi</label>
              <input
                name="fatherNameHindi"
                value={form.fatherNameHindi}
                onChange={handleChange}
                placeholder="Enter father's name in Hindi"
              />
            </div>
            <div className="form-field">
              <label>7. Mother's Name — English</label>
              <input
                name="motherNameEnglish"
                value={form.motherNameEnglish}
                onChange={handleChange}
                placeholder="Mother's name"
              />
            </div>
            <div className="form-field">
              <label>8. Mother's Name in Hindi</label>
              <input
                name="motherNameHindi"
                value={form.motherNameHindi}
                onChange={handleChange}
                placeholder="Enter mother's name in Hindi"
              />
            </div>
          </div>
        </div>

        {/* ============ DATES ============ */}
        <div className="bio-section">
          <h3>Important Dates</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>9. Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={form.dateOfBirth}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>10. Date of Enlistment</label>
              <input
                type="date"
                name="dateOfEnlistment"
                value={form.dateOfEnlistment}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>11. Date of Appointment</label>
              <input
                type="date"
                name="dateOfAppointment"
                value={form.dateOfAppointment}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* ============ POSTING ============ */}
        <div className="bio-section">
          <h3>Posting Details</h3>
          <div className="bio-grid">
            <div className="form-field full-width">
              <label>12. Present Posting Details</label>
              <input
                name="presentPosting"
                value={form.presentPosting}
                onChange={handleChange}
                placeholder="Present posting details"
              />
            </div>
            <div className="form-field full-width">
              <label>13. Permanent Posting Details</label>
              <input
                name="permanentPosting"
                value={form.permanentPosting}
                onChange={handleChange}
                placeholder="Permanent posting details"
              />
            </div>
          </div>
        </div>

        {/* ============ ID NUMBERS ============ */}
        <div className="bio-section">
          <h3>ID Numbers</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>14. Aadhar Number</label>
              <input
                name="aadharNumber"
                value={form.aadharNumber}
                onChange={handleChange}
                placeholder="XXXX XXXX XXXX"
                maxLength={14}
              />
            </div>
            <div className="form-field">
              <label>15. PAN Number</label>
              <input
                name="panNumber"
                value={form.panNumber}
                onChange={handleChange}
                placeholder="ABCDE1234F"
                maxLength={10}
              />
            </div>
          </div>
        </div>

        {/* ============ CONTACT ============ */}
        <div className="bio-section">
          <h3>Contact Information</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>16. Mobile Number *</label>
              <input
                name="mobileNumber"
                value={form.mobileNumber}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
              />
              <div className="whatsapp-radio">
                <span>WhatsApp:</span>
                <label className="inline-check">
                  <input
                    type="radio"
                    name="mobileWhatsapp"
                    value="Y"
                    checked={form.mobileWhatsapp === "Y"}
                    onChange={handleChange}
                  />{" "}
                  Y
                </label>
                <label className="inline-check">
                  <input
                    type="radio"
                    name="mobileWhatsapp"
                    value="N"
                    checked={form.mobileWhatsapp === "N"}
                    onChange={handleChange}
                  />{" "}
                  N
                </label>
              </div>
            </div>
            <div className="form-field">
              <label>17. Alternate Mobile No.</label>
              <input
                name="alternateMobile"
                value={form.alternateMobile}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
              <div className="whatsapp-radio">
                <span>WhatsApp:</span>
                <label className="inline-check">
                  <input
                    type="radio"
                    name="alternateWhatsapp"
                    value="Y"
                    checked={form.alternateWhatsapp === "Y"}
                    onChange={handleChange}
                  />{" "}
                  Y
                </label>
                <label className="inline-check">
                  <input
                    type="radio"
                    name="alternateWhatsapp"
                    value="N"
                    checked={form.alternateWhatsapp === "N"}
                    onChange={handleChange}
                  />{" "}
                  N
                </label>
              </div>
            </div>
            <div className="form-field">
              <label>18. Guardian Contact No.</label>
              <input
                name="guardianContact"
                value={form.guardianContact}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div className="form-field">
              <label>Guardian Name</label>
              <input
                name="guardianName"
                value={form.guardianName}
                onChange={handleChange}
                placeholder="Guardian's name"
              />
            </div>
            <div className="form-field">
              <label>Relation</label>
              <input
                name="guardianRelation"
                value={form.guardianRelation}
                onChange={handleChange}
                placeholder="Relation"
              />
            </div>
            <div className="form-field">
              <label>19. Emergency Contact No.</label>
              <input
                name="emergencyContact"
                value={form.emergencyContact}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div className="form-field">
              <label>Emergency Contact Name</label>
              <input
                name="emergencyName"
                value={form.emergencyName}
                onChange={handleChange}
                placeholder="Name"
              />
            </div>
            <div className="form-field">
              <label>Emergency Contact Relation</label>
              <input
                name="emergencyRelation"
                value={form.emergencyRelation}
                onChange={handleChange}
                placeholder="Relation"
              />
            </div>
            <div className="form-field full-width">
              <label>20. Email ID</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>
          </div>
        </div>

        {/* ============ ZONE ============ */}
        <div className="bio-section">
          <h3>Zone &amp; Location</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>21. Zone</label>
              <select name="zone" value={form.zone} onChange={handleChange}>
                <option value="">Select Zone</option>
                <option>NR</option>
                <option>NCR</option>
                <option>NER</option>
                <option>NFR</option>
                <option>NWR</option>
                <option>CR</option>
                <option>WR</option>
                <option>WCR</option>
                <option>SR</option>
                <option>SCR</option>
                <option>SER</option>
                <option>SECR</option>
                <option>SWR</option>
                <option>ER</option>
                <option>ECR</option>
                <option>ECoR</option>
                <option>SCoR</option>
                <option>Metro</option>
                <option>RPSF</option>
              </select>
            </div>
            <div className="form-field">
              <label>22. Nearest Rly Station</label>
              <input
                name="nearestStation"
                value={form.nearestStation}
                onChange={handleChange}
                placeholder="Nearest railway station"
              />
            </div>
          </div>
        </div>

        {/* ============ CATEGORY ============ */}
        <div className="bio-section">
          <h3>Identification &amp; Category</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>23. Identification Mark 1</label>
              <input
                name="identificationMark1"
                value={form.identificationMark1}
                onChange={handleChange}
                placeholder="First mark"
              />
            </div>
            <div className="form-field">
              <label>24. Identification Mark 2</label>
              <input
                name="identificationMark2"
                value={form.identificationMark2}
                onChange={handleChange}
                placeholder="Second mark"
              />
            </div>
            <div className="form-field">
              <label>25. Religion</label>
              <input
                name="religion"
                value={form.religion}
                onChange={handleChange}
                placeholder="Religion"
              />
            </div>
            <div className="form-field">
              <label>26. Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>General</option>
                <option>OBC</option>
                <option>SC</option>
                <option>ST</option>
                <option>EWS</option>
              </select>
            </div>
            <div className="form-field">
              <label>Cast</label>
              <input
                name="caste"
                value={form.caste}
                onChange={handleChange}
                placeholder="Caste"
              />
            </div>
            <div className="form-field">
              <label>27. Alloted Category</label>
              <input
                name="allotedCategory"
                value={form.allotedCategory}
                onChange={handleChange}
                placeholder="Alloted category"
              />
            </div>
            <div className="form-field">
              <label>28. Blood Group</label>
              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>
          </div>
        </div>

        {/* ============ EDUCATION ============ */}
        <div className="bio-section">
          <h3>Education &amp; Skills</h3>
          <div className="bio-grid">
            <div className="form-field full-width">
              <label>29-30. Educational Qualification</label>
              <textarea
                name="educationalQualification"
                value={form.educationalQualification}
                onChange={handleChange}
                rows="3"
                placeholder="Educational qualifications..."
              />
            </div>
            <div className="form-field full-width">
              <label>31. Professional Knowledge — Computer</label>
              <textarea
                name="professionalKnowledge"
                value={form.professionalKnowledge}
                onChange={handleChange}
                rows="2"
                placeholder="e.g., MS Office..."
              />
            </div>
            <div className="form-field full-width">
              <label>32. Vocational Training</label>
              <textarea
                name="vocationalTraining"
                value={form.vocationalTraining}
                onChange={handleChange}
                rows="2"
                placeholder="Vocational training..."
              />
            </div>
          </div>
        </div>

        {/* ============ EXPERIENCE ============ */}
        <div className="bio-section">
          <h3>33. Other Experience</h3>
          <div className="checkbox-group">
            <label className="inline-check">
              <input
                type="checkbox"
                name="expSwimming"
                checked={form.expSwimming}
                onChange={handleChange}
              />{" "}
              Swimming
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="expCycling"
                checked={form.expCycling}
                onChange={handleChange}
              />{" "}
              Cycling
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="expMotorcycle"
                checked={form.expMotorcycle}
                onChange={handleChange}
              />{" "}
              Motorcycle
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="expCar"
                checked={form.expCar}
                onChange={handleChange}
              />{" "}
              CAR
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="expDrivingLicense"
                checked={form.expDrivingLicense}
                onChange={handleChange}
              />{" "}
              Driving License
            </label>
          </div>
        </div>

        {/* ============ LANGUAGE ============ */}
        <div className="bio-section">
          <h3>Language</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>34. Language Known</label>
              <input
                name="languageKnown"
                value={form.languageKnown}
                onChange={handleChange}
                placeholder="Hindi, English"
              />
            </div>
            <div className="form-field">
              <label>35. Exam Language</label>
              <input
                name="examLanguage"
                value={form.examLanguage}
                onChange={handleChange}
                placeholder="Language for exam"
              />
            </div>
          </div>
        </div>

        {/* ============ BODY ============ */}
        <div className="bio-section">
          <h3>36. Body Measurement</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>Height (cm)</label>
              <input
                name="height"
                value={form.height}
                onChange={handleChange}
                placeholder="175"
              />
            </div>
            <div className="form-field">
              <label>Weight (kg)</label>
              <input
                name="weight"
                value={form.weight}
                onChange={handleChange}
                placeholder="70"
              />
            </div>
          </div>
        </div>

        {/* ============ ADDRESS ============ */}
        <div className="bio-section">
          <h3>Address</h3>
          <div className="bio-grid">
            <div className="form-field full-width">
              <label>37. Present Address</label>
              <textarea
                name="presentAddress"
                value={form.presentAddress}
                onChange={handleChange}
                rows="2"
                placeholder="Current address..."
              />
            </div>
            <div className="form-field">
              <label>Present Pin Code</label>
              <input
                name="presentPinCode"
                value={form.presentPinCode}
                onChange={handleChange}
                placeholder="XXXXXX"
                maxLength={6}
              />
            </div>
            <div className="form-field full-width">
              <label>38. Permanent Address</label>
              <textarea
                name="permanentAddress"
                value={form.permanentAddress}
                onChange={handleChange}
                rows="2"
                placeholder="Permanent address..."
              />
            </div>
            <div className="form-field">
              <label>Permanent Pin Code</label>
              <input
                name="permanentPinCode"
                value={form.permanentPinCode}
                onChange={handleChange}
                placeholder="XXXXXX"
                maxLength={6}
              />
            </div>
            <div className="form-field">
              <label>39. State</label>
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="State"
              />
            </div>
          </div>
        </div>

        {/* ============ FAMILY ============ */}
        <div className="bio-section">
          <h3>Family Details</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>40. Marital Status</label>
              <select
                name="maritalStatus"
                value={form.maritalStatus}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Single</option>
                <option>Married</option>
                <option>Divorced</option>
                <option>Widowed</option>
              </select>
            </div>
            <div className="form-field">
              <label>41. Spouse Name</label>
              <input
                name="spouseName"
                value={form.spouseName}
                onChange={handleChange}
                placeholder="Spouse's name"
              />
            </div>
            <div className="form-field full-width">
              <label>42. Name of Children</label>
              <input
                name="childrenName"
                value={form.childrenName}
                onChange={handleChange}
                placeholder="Children names"
              />
            </div>
            <div className="form-field full-width">
              <label>43. Nominee</label>
              <input
                name="nominee"
                value={form.nominee}
                onChange={handleChange}
                placeholder="Nominee name"
              />
            </div>
          </div>
        </div>

        {/* ============ EMPLOYMENT ============ */}
        <div className="bio-section">
          <h3>44. Previous Employment</h3>
          <textarea
            name="previousEmployment"
            value={form.previousEmployment}
            onChange={handleChange}
            rows="3"
            placeholder="Previous employment details..."
          />
        </div>

        {/* ============ BANK ============ */}
        <div className="bio-section">
          <h3>Bank Details</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>45. Bank Name</label>
              <input
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                placeholder="Bank name"
              />
            </div>
            <div className="form-field">
              <label>Account Number</label>
              <input
                name="bankAccountNo"
                value={form.bankAccountNo}
                onChange={handleChange}
                placeholder="Account number"
              />
            </div>
            <div className="form-field">
              <label>46. IFSC Code</label>
              <input
                name="bankIFSC"
                value={form.bankIFSC}
                onChange={handleChange}
                placeholder="IFSC code"
              />
            </div>
            <div className="form-field">
              <label>MICR Code</label>
              <input
                name="bankMICR"
                value={form.bankMICR}
                onChange={handleChange}
                placeholder="MICR code"
              />
            </div>
            <div className="form-field full-width">
              <label>47. Bank Branch Address</label>
              <textarea
                name="bankBranchAddress"
                value={form.bankBranchAddress}
                onChange={handleChange}
                rows="2"
                placeholder="Branch address..."
              />
            </div>
          </div>
        </div>

        {/* ============ MEDICAL ============ */}
        <div className="bio-section">
          <h3>Medical Information</h3>
          <div className="bio-grid">
            <div className="form-field full-width">
              <label>48. Medical History</label>
              <textarea
                name="medicalHistory"
                value={form.medicalHistory}
                onChange={handleChange}
                rows="2"
                placeholder="Medical history..."
              />
            </div>
            <div className="form-field full-width">
              <label>49. Medical Place</label>
              <input
                name="medicalPlace"
                value={form.medicalPlace}
                onChange={handleChange}
                placeholder="Medical place"
              />
            </div>
          </div>
        </div>

        {/* ============ FOOD ============ */}
        <div className="bio-section">
          <h3>50. Vegetarian / Non-Vegetarian</h3>
          <div className="checkbox-group">
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodVeg"
                checked={form.foodVeg}
                onChange={handleChange}
              />{" "}
              Veg
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodNonVeg"
                checked={form.foodNonVeg}
                onChange={handleChange}
              />{" "}
              Non Veg
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodEgg"
                checked={form.foodEgg}
                onChange={handleChange}
              />{" "}
              Egg
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodFish"
                checked={form.foodFish}
                onChange={handleChange}
              />{" "}
              Fish
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodChicken"
                checked={form.foodChicken}
                onChange={handleChange}
              />{" "}
              Chicken
            </label>
            <label className="inline-check">
              <input
                type="checkbox"
                name="foodMutton"
                checked={form.foodMutton}
                onChange={handleChange}
              />{" "}
              Mutton
            </label>
          </div>
        </div>

        {/* ============ SIZES ============ */}
        <div className="bio-section">
          <h3>Cloth &amp; Footwear Size</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>51. Shirt Size</label>
              <input
                name="shirtSize"
                value={form.shirtSize}
                onChange={handleChange}
                placeholder="40"
              />
            </div>
            <div className="form-field">
              <label>Trouser Size</label>
              <input
                name="trouserSize"
                value={form.trouserSize}
                onChange={handleChange}
                placeholder="32"
              />
            </div>
            <div className="form-field">
              <label>52. Shoes Size</label>
              <input
                name="shoesSize"
                value={form.shoesSize}
                onChange={handleChange}
                placeholder="9"
              />
            </div>
            <div className="form-field">
              <label>Slipper Size</label>
              <input
                name="slipperSize"
                value={form.slipperSize}
                onChange={handleChange}
                placeholder="9"
              />
            </div>
          </div>
        </div>

        {/* ============ REPORTING ============ */}
        <div className="bio-section">
          <h3>53. Date of Reporting</h3>
          <div className="bio-grid">
            <div className="form-field">
              <label>Date</label>
              <input
                type="date"
                name="dateOfReporting"
                value={form.dateOfReporting}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Diary Entry No.</label>
              <input
                name="diaryEntryNo"
                value={form.diaryEntryNo}
                onChange={handleChange}
                placeholder="Diary entry no."
              />
            </div>
            <div className="form-field">
              <label>Time</label>
              <input
                type="time"
                name="reportingTime"
                value={form.reportingTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* ============ ANY OTHER ============ */}
        <div className="bio-section">
          <h3>54. Any Other</h3>
          <textarea
            name="anyOther"
            value={form.anyOther}
            onChange={handleChange}
            rows="3"
            placeholder="Any other information..."
          />
        </div>

        {/* ============ DECLARATION ============ */}
        <div className="bio-section declaration-section">
          <h3>55. Declaration / Undertaking</h3>
          <p className="declaration-text">
            "I solemnly declare that the particulars furnished above are true,
            complete, and correct. In the event of any statement or information
            being found false, fabricated, or suppressed, my
            candidature/training may be cancelled, and I shall be subject to
            disciplinary and penal action under the relevant Force Rules and
            law."
          </p>
          <label className="inline-check declaration-check">
            <input
              type="checkbox"
              name="declarationAccepted"
              checked={form.declarationAccepted}
              onChange={handleChange}
              required
            />
            I accept the above Declaration / Undertaking
          </label>
        </div>

        {/* ============ SUBMIT ============ */}
        <div className="bio-form-actions">
          <button
            type="button"
            className="btn-reset"
            onClick={() => {
              if (window.confirm("Reset entire form?")) setForm(initialForm);
            }}
          >
            Reset Form
          </button>
          <button type="submit" className="primary" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Registration"}
          </button>
        </div>
      </form>

      {/* ============ CSS ============ */}
      <style>{`
        .public-register-wrapper {
          min-height: 100vh;
          background: var(--dark-bg);
          padding: 40px 20px 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .public-register-header {
          text-align: center;
          margin-bottom: 30px;
          max-width: 700px;
        }

        .public-register-logo {
          width: 90px;
          height: 90px;
          object-fit: contain;
          border-radius: 50%;
          border: 3px solid var(--gold);
          box-shadow: 0 0 30px rgba(212, 175, 55, 0.4);
          margin-bottom: 16px;
          animation: float 4s ease-in-out infinite;
        }

        .public-register-header h1 {
          color: var(--gold);
          font-family: 'Rajdhani', sans-serif;
          font-size: 32px;
          letter-spacing: 3px;
          margin: 0 0 8px;
          text-transform: uppercase;
        }

        .public-register-header p {
          color: rgba(255, 255, 255, 0.6);
          margin: 4px 0;
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .public-register-header .motto {
          color: var(--gold);
          font-style: italic;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: none;
        }

        .public-form {
          width: 100%;
          max-width: 1100px;
        }

        /* ============ PLACEHOLDER — WHITE ============ */
        .public-form input::placeholder,
        .public-form textarea::placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
          opacity: 1 !important;
        }

        .public-form input::-webkit-input-placeholder,
        .public-form textarea::-webkit-input-placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
        }

        .public-form input::-moz-placeholder,
        .public-form textarea::-moz-placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
        }

        /* ============ SUBMIT BUTTON HOVER ============ */
        .public-form .bio-form-actions button.primary {
          position: relative;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .public-form .bio-form-actions button.primary:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 12px 35px rgba(212, 175, 55, 0.5),
                      0 0 25px rgba(212, 175, 55, 0.3);
          letter-spacing: 2px;
        }

        .public-form .bio-form-actions button.primary:active:not(:disabled) {
          transform: translateY(-1px) scale(0.99);
        }

        /* Shine effect on hover */
        .public-form .bio-form-actions button.primary::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          transition: left 0.6s ease;
        }

        .public-form .bio-form-actions button.primary:hover:not(:disabled)::before {
          left: 100%;
        }

                /* Reset Button Hover */
        .public-form .bio-form-actions button.btn-reset {
          position: relative;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .public-form .bio-form-actions button.btn-reset:hover:not(:disabled) {
          background: rgba(212, 175, 55, 0.15);
          color: var(--gold);
          border-color: var(--gold);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25);
          letter-spacing: 2px;
        }

        .public-form .bio-form-actions button.btn-reset:active:not(:disabled) {
          transform: translateY(-1px) scale(0.99);
        }

        /* ============ SUCCESS CARD ANIMATION ============ */
        .public-register-card {
          max-width: 500px;
          margin: 60px auto;
          padding: 50px 40px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 16px;
          text-align: center;
          animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.7) translateY(30px);
          }
          60% {
            opacity: 1;
            transform: scale(1.03) translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .public-register-card h2 {
          color: var(--gold);
          font-family: 'Rajdhani', sans-serif;
          font-size: 24px;
          letter-spacing: 2px;
          margin: 16px 0;
        }

        .public-register-card p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          line-height: 1.8;
          margin: 8px 0;
        }

        .public-register-card .muted {
          color: rgba(255, 255, 255, 0.5);
        }

        .public-register-card .redirect-note {
          color: rgba(212, 175, 55, 0.7);
          font-size: 12px;
          margin-top: 24px;
          letter-spacing: 1px;
        }

        /* ============ SUCCESS ICON BOUNCE ============ */
        .success-icon {
          font-size: 60px;
          margin-bottom: 10px;
          display: inline-block;
          animation: bounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
          70% {
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* ============ INVALID ICON SHAKE ============ */
        .invalid-icon {
          font-size: 60px;
          margin-bottom: 10px;
          display: inline-block;
          animation: shake 0.6s ease;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        /* ============ BUTTONS ============ */
        .public-btn-primary {
          padding: 12px 30px;
          background: linear-gradient(135deg, var(--maroon), var(--maroon-light));
          color: var(--gold);
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 8px;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s;
          font-family: 'Outfit', sans-serif;
        }

        .public-btn-primary:hover {
          background: linear-gradient(135deg, var(--gold-dark), var(--gold));
          color: var(--dark-bg);
          box-shadow: 0 8px 28px rgba(212, 175, 55, 0.5);
          transform: translateY(-2px);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 700px) {
          .public-register-wrapper { padding: 20px 12px 40px; }
          .public-register-header h1 { font-size: 24px; letter-spacing: 2px; }
          .public-register-header p { font-size: 11px; }
          .public-register-card { padding: 30px 20px; margin: 30px auto; }
        }
      `}</style>
    </div>
  );
}
