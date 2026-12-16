import PanInput from "../../components/shared/PanInput";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../../components/user/UserSidebar";
import UserTopbar from "../../components/user/UserTopbar";
import {
  getUserProfile,
  updateUserProfile,
  getMyDocuments,
  uploadMyDocuments,
  deleteMyDocument,
  fetchMyDocumentBlob,
} from "../../utils/api.js";

const initialForm = {
  photo: "",
  nameEnglish: "",
  nameHindi: "",
  fatherNameEnglish: "",
  fatherNameHindi: "",
  motherNameEnglish: "",
  motherNameHindi: "",
  panNumber: "",
  mobileNumber: "",
  alternateMobile: "",
  mobileWhatsapp: "",
  alternateWhatsapp: "",
  email: "",
  presentAddress: "",
  presentPinCode: "",
  permanentAddress: "",
  permanentPinCode: "",
  state: "",
  bloodGroup: "",
  religion: "",
  category: "",
  caste: "",
};

export default function UserProfileUpdate() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // === Documents State ===
  const [docs, setDocs] = useState([]);
  const [docLabel, setDocLabel] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [docMsg, setDocMsg] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("rpsf_user_token");
    if (!token) {
      navigate("/login");
      return;
    }
    load();
    loadDocs();
  }, [navigate]);

  const load = async () => {
    try {
      const data = await getUserProfile();
      setForm({
        photo: data.photo || "",
        nameEnglish: data.nameEnglish || "",
        nameHindi: data.nameHindi || "",
        fatherNameEnglish: data.fatherNameEnglish || "",
        fatherNameHindi: data.fatherNameHindi || "",
        motherNameEnglish: data.motherNameEnglish || "",
        motherNameHindi: data.motherNameHindi || "",
        panNumber: data.panNumber || "",
        mobileNumber: data.mobileNumber || "",
        alternateMobile: data.alternateMobile || "",
        mobileWhatsapp: data.mobileWhatsapp || "",
        alternateWhatsapp: data.alternateWhatsapp || "",
        email: data.email || "",
        presentAddress: data.presentAddress || "",
        presentPinCode: data.presentPinCode || "",
        permanentAddress: data.permanentAddress || "",
        permanentPinCode: data.permanentPinCode || "",
        state: data.state || "",
        bloodGroup: data.bloodGroup || "",
        religion: data.religion || "",
        category: data.category || "",
        caste: data.caste || "",
      });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const loadDocs = async () => {
    try {
      const data = await getMyDocuments();
      setDocs(data.documents || []);
    } catch (e) {
      setDocMsg(`❌ ${e.message || "Failed to fetch documents"}`);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setDocMsg("Pehle koi file select karo");
      return;
    }
    setUploading(true);
    setDocMsg("");
    try {
      const fd = new FormData();
      selectedFiles.forEach((f) => fd.append("documents", f));
      fd.append("label", docLabel || "Document");
      await uploadMyDocuments(fd);
      setSelectedFiles([]);
      setDocLabel("");
      await loadDocs();
      setDocMsg("✅ Documents upload ho gaye!");
    } catch (err) {
      setDocMsg("❌ " + (err.message || "Upload failed"));
    } finally {
      setUploading(false);
    }
  };

  const handleViewDoc = async (docId) => {
    const documentWindow = window.open("about:blank", "_blank");
    if (!documentWindow) {
      setDocMsg("❌ Allow pop-ups to open this document.");
      return;
    }
    documentWindow.opener = null;
    try {
      const blob = await fetchMyDocumentBlob(docId);
      const objectUrl = URL.createObjectURL(blob);
      documentWindow.location.replace(objectUrl);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (e) {
      documentWindow.close();
      setDocMsg(`❌ ${e.message || "Document open nahi hua"}`);
    }
  };

  const handleDeleteDoc = async (docId) => {
    if (!window.confirm("Kya ye document delete karna hai?")) return;
    try {
      await deleteMyDocument(docId);
      await loadDocs();
    } catch (e) {
      setDocMsg(`❌ ${e.message || "Delete failed"}`);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setMessage({ text: "", type: "" });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage({ text: "Please select a valid image", type: "error" });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setMessage({ text: "Image size should be less than 2MB", type: "error" });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setForm({ ...form, photo: event.target.result });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: "", type: "" });

    try {
      const { mobileNumber, ...payload } = form;
      await updateUserProfile(payload);
      setMessage({ text: "✅ Profile updated successfully!", type: "success" });
    } catch (err) {
      setMessage({ text: "❌ " + err.message, type: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Reset all changes?")) {
      load();
    }
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <UserSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="admin-main">
          <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="admin-content">
            <div
              style={{
                padding: "80px",
                textAlign: "center",
                color: "var(--gold)",
              }}
            >
              Loading...
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-main">
        <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="admin-content">
          <div className="form-page bio-form-page">
            <div className="bio-form-header">
              <h2>UPDATE PROFILE</h2>
              <p>Keep your personal information up to date</p>
            </div>

            <form onSubmit={handleSubmit} className="bio-form">
              {/* ==================== PHOTO ==================== */}
              <div className="bio-section photo-upload-section">
                <h3>Profile Photo</h3>
                <div className="photo-upload-wrap">
                  {form.photo ? (
                    <div className="photo-preview-box">
                      <img
                        src={form.photo}
                        alt="Profile"
                        className="photo-preview"
                      />
                    </div>
                  ) : (
                    <label className="photo-dropzone">
                      <div className="photo-drop-icon">📷</div>
                      <span className="photo-drop-text">Upload Photo</span>
                      <small>JPG, PNG — Max 2MB</small>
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
                      <strong>Change Photo</strong>
                    </p>
                    <ul>
                      <li>Passport size photo</li>
                      <li>Recent, clear, front-facing</li>
                      <li>Max file size: 2MB</li>
                    </ul>
                    {form.photo && (
                      <label
                        className="btn-reset"
                        style={{
                          display: "inline-block",
                          marginTop: "12px",
                          padding: "8px 16px",
                          cursor: "pointer",
                          borderRadius: "8px",
                        }}
                      >
                        Change Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          hidden
                        />
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* ==================== NAME & PARENTS ==================== */}
              <div className="bio-section">
                <h3>Name &amp; Parents</h3>
                <div className="bio-grid">
                  <div className="form-field">
                    <label>Name (English)</label>
                    <input
                      name="nameEnglish"
                      value={form.nameEnglish}
                      onChange={handleChange}
                      placeholder="Full name in English"
                    />
                  </div>
                  <div className="form-field">
                    <label>Name in Hindi</label>
                    <input
                      name="nameHindi"
                      value={form.nameHindi}
                      onChange={handleChange}
                      placeholder="Enter name in Hindi"
                    />
                  </div>
                  <div className="form-field">
                    <label>Father's Name (English)</label>
                    <input
                      name="fatherNameEnglish"
                      value={form.fatherNameEnglish}
                      onChange={handleChange}
                      placeholder="Father's name"
                    />
                  </div>
                  <div className="form-field">
                    <label>Father's Name in Hindi</label>
                    <input
                      name="fatherNameHindi"
                      value={form.fatherNameHindi}
                      onChange={handleChange}
                      placeholder="Enter father's name in Hindi"
                    />
                  </div>
                  <div className="form-field">
                    <label>Mother's Name (English)</label>
                    <input
                      name="motherNameEnglish"
                      value={form.motherNameEnglish}
                      onChange={handleChange}
                      placeholder="Mother's name"
                    />
                  </div>
                  <div className="form-field">
                    <label>Mother's Name in Hindi</label>
                    <input
                      name="motherNameHindi"
                      value={form.motherNameHindi}
                      onChange={handleChange}
                      placeholder="Enter mother's name in Hindi"
                    />
                  </div>
                </div>
              </div>

              {/* ==================== CONTACT ==================== */}
              <div className="bio-section">
                <h3>Contact Information</h3>
                <div className="bio-grid">
                  <div className="form-field">
                    <PanInput value={form.panNumber} onChange={(panNumber) => setForm({ ...form, panNumber })} />
                  </div>
                  <div className="form-field">
                    <label>
                      Mobile Number{" "}
                      <small style={{ color: "var(--muted)" }}>
                        (cannot be changed)
                      </small>
                    </label>
                    <input
                      name="mobileNumber"
                      value={form.mobileNumber}
                      readOnly
                      style={{
                        background: "var(--paper)",
                        color: "var(--muted)",
                        cursor: "not-allowed",
                      }}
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
                    <label>Alternate Mobile</label>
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
                  <div className="form-field full-width">
                    <label>Email ID</label>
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

              {/* ==================== ADDRESS ==================== */}
              <div className="bio-section">
                <h3>Address</h3>
                <div className="bio-grid">
                  <div className="form-field full-width">
                    <label>Present Address</label>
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
                    <label>Permanent Address</label>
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
                    <label>State</label>
                    <input
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="State"
                    />
                  </div>
                </div>
              </div>

              {/* ==================== CATEGORY ==================== */}
              <div className="bio-section">
                <h3>Other Details</h3>
                <div className="bio-grid">
                  <div className="form-field">
                    <label>Blood Group</label>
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
                  <div className="form-field">
                    <label>Religion</label>
                    <input
                      name="religion"
                      value={form.religion}
                      onChange={handleChange}
                      placeholder="Religion"
                    />
                  </div>
                  <div className="form-field">
                    <label>Category</label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option>General</option>
                      <option>OBC</option>
                      <option>SC</option>
                      <option>ST</option>
                      <option>EWS</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Caste</label>
                    <input
                      name="caste"
                      value={form.caste}
                      onChange={handleChange}
                      placeholder="Caste"
                    />
                  </div>
                </div>
              </div>

              {message.text && (
                <div
                  className="form-error"
                  style={{
                    background:
                      message.type === "success"
                        ? "rgba(74,222,128,0.15)"
                        : "rgba(239,68,68,0.15)",
                    borderColor:
                      message.type === "success" ? "#4ade80" : "#ef4444",
                    color: message.type === "success" ? "#4ade80" : "#ef4444",
                  }}
                >
                  {message.text}
                </div>
              )}

              <div className="bio-form-actions">
                <button
                  type="button"
                  className="btn-reset"
                  onClick={handleReset}
                  disabled={saving}
                >
                  Reset
                </button>
                <button type="submit" className="primary" disabled={saving}>
                  {saving ? "Saving..." : "Submit"}
                </button>
              </div>
            </form>

            {/* ==================== DOCUMENTS SECTION (NEW) ==================== */}
            <div className="bio-section" style={{ marginTop: "30px" }}>
              <h3>📎 My Documents (Private)</h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--muted)",
                  marginBottom: "15px",
                }}
              >
                Upload documents (PDF, JPG, PNG). These are private and only
                accessible to you and the Admin.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              >
                <input
                  type="text"
                  placeholder="Document Label (e.g. Aadhar, Photo)"
                  value={docLabel}
                  onChange={(e) => setDocLabel(e.target.value)}
                  style={{
                    padding: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    flex: "1",
                    minWidth: "200px",
                  }}
                />
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) =>
                    setSelectedFiles(Array.from(e.target.files || []))
                  }
                />
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={uploading}
                  className="primary"
                  style={{ padding: "8px 16px", cursor: "pointer" }}
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>

              {docMsg && (
                <p
                  style={{
                    color: docMsg.includes("✅") ? "#16a34a" : "#dc2626",
                    fontSize: "13px",
                    marginBottom: "10px",
                  }}
                >
                  {docMsg}
                </p>
              )}

              {docs.length === 0 ? (
                <p
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#888",
                    background: "var(--paper)",
                    borderRadius: "8px",
                  }}
                >
                  Koi document upload nahi kiya.
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    className="users-table"
                    style={{ width: "100%", minWidth: "400px" }}
                  >
                    <thead>
                      <tr>
                        <th>Label</th>
                        <th>File Name</th>
                        <th>Uploaded</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {docs.map((d) => (
                        <tr key={d._id}>
                          <td>{d.label}</td>
                          <td>{d.originalName}</td>
                          <td>{new Date(d.uploadedAt).toLocaleDateString()}</td>
                          <td>
                            <button
                              type="button"
                              onClick={() => handleViewDoc(d._id)}
                              style={{
                                marginRight: "8px",
                                padding: "4px 10px",
                                cursor: "pointer",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                                background: "#fff",
                              }}
                            >
                              View
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDoc(d._id)}
                              style={{
                                padding: "4px 10px",
                                cursor: "pointer",
                                border: "1px solid #fca5a5",
                                borderRadius: "4px",
                                background: "#fef2f2",
                                color: "#dc2626",
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
