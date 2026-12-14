import { useState, useEffect } from "react";
import {
  getVerifiedUsers,
  blockUser,
  updateUser,
  getTrainingClasses,
  getAllCourses,
  issueUserCredentials,
  generateUserRollNumber,
  assignUserEnrollmentNumber,
  getTraineeDocuments,
  fetchTraineeDocumentBlob,
} from "../../utils/api.js";
import CredentialReveal from "../../components/admin/CredentialReveal.jsx";

export default function UsersVerified() {
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [credentials, setCredentials] = useState(null);
  const [issuingUserId, setIssuingUserId] = useState("");
  const [generatingRollNumberId, setGeneratingRollNumberId] = useState("");
  const [assigningEnrollmentId, setAssigningEnrollmentId] = useState("");
  const [documentsModal, setDocumentsModal] = useState(null);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [documentsError, setDocumentsError] = useState("");
  const [openingDocumentId, setOpeningDocumentId] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const [data, classData, courseData] = await Promise.all([
        getVerifiedUsers(),
        getTrainingClasses(),
        getAllCourses(),
      ]);
      setUsers(data);
      setClasses(classData);
      setCourses(courseData);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) =>
    setEditing({
      ...user,
      classId: user.classId?._id || user.classId || "",
      enrollmentCourseId:
        user.enrollmentCourseId?._id || user.enrollmentCourseId || "",
      joiningDate: user.joiningDate
        ? new Date(user.joiningDate).toISOString().slice(0, 10)
        : "",
    });

  const getClassName = (classId) =>
    classes.find((trainingClass) => trainingClass._id === classId)?.name ||
    "Unassigned";

  const handleBlock = async (id, name) => {
    if (!window.confirm(`Block ${name}?`)) return;
    try {
      await blockUser(id);
      setUsers(users.filter((u) => u._id !== id));
      alert(`🚫 ${name} blocked`);
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  const handleIssueCredentials = async (user) => {
    const message = user.registrationNumber
      ? `Issue a new temporary password for ${user.nameEnglish}? Their registration number will remain unchanged.`
      : `Issue a registration number and temporary password for ${user.nameEnglish}?`;
    if (!window.confirm(message)) return;

    setIssuingUserId(user._id);
    try {
      const result = await issueUserCredentials(user._id);
      setUsers((current) =>
        current.map((item) =>
          item._id === user._id ? result.data : item,
        ),
      );
      setCredentials(result.credentials);
    } catch (err) {
      alert("❌ " + err.message);
    } finally {
      setIssuingUserId("");
    }
  };

  const handleGenerateRollNumber = async (user) => {
    setGeneratingRollNumberId(user._id);
    try {
      const result = await generateUserRollNumber(user._id);
      setUsers((current) =>
        current.map((item) =>
          item._id === user._id ? result.data : item,
        ),
      );
    } catch (err) {
      alert("❌ " + err.message);
    } finally {
      setGeneratingRollNumberId("");
    }
  };

  const handleAssignEnrollmentNumber = async (user) => {
    setAssigningEnrollmentId(user._id);
    try {
      const result = await assignUserEnrollmentNumber(user._id);
      setUsers((current) =>
        current.map((item) =>
          item._id === user._id ? result.data : item,
        ),
      );
    } catch (err) {
      alert("❌ " + err.message);
    } finally {
      setAssigningEnrollmentId("");
    }
  };

  const handleViewDocuments = async (user) => {
    setDocumentsModal({
      userId: user._id,
      name: user.nameEnglish || "Trainee",
      documents: [],
    });
    setDocumentsLoading(true);
    setDocumentsError("");
    try {
      const result = await getTraineeDocuments(user._id);
      setDocumentsModal({
        userId: user._id,
        name: result.name || user.nameEnglish || "Trainee",
        documents: result.documents || [],
      });
    } catch (err) {
      setDocumentsError(err.message || "Failed to fetch trainee documents");
    } finally {
      setDocumentsLoading(false);
    }
  };

  const handleOpenTraineeDocument = async (document) => {
    const documentWindow = window.open("about:blank", "_blank");
    if (!documentWindow) {
      setDocumentsError("Allow pop-ups to open this document.");
      return;
    }
    documentWindow.opener = null;
    setOpeningDocumentId(document._id);
    setDocumentsError("");
    try {
      const blob = await fetchTraineeDocumentBlob(
        documentsModal.userId,
        document._id,
      );
      const objectUrl = URL.createObjectURL(blob);
      documentWindow.location.replace(objectUrl);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (err) {
      documentWindow.close();
      setDocumentsError(err.message || "Failed to open document");
    } finally {
      setOpeningDocumentId("");
    }
  };

  const saveEdit = async () => {
    setSaving(true);
    try {
      const updates = {
        nameEnglish: editing.nameEnglish,
        fatherNameEnglish: editing.fatherNameEnglish,
        dateOfBirth: editing.dateOfBirth,
        rank: editing.rank,
        educationalQualification: editing.educationalQualification,
        battalion: editing.battalion,
        employeeNumber: editing.employeeNumber,
        mobileNumber: editing.mobileNumber,
        email: editing.email,
        presentAddress: editing.presentAddress,
        permanentAddress: editing.permanentAddress,
        zone: editing.zone,
        classId: editing.classId || null,
        joiningDate: editing.joiningDate || null,
        enrollmentCourseId: editing.enrollmentCourseId || null,
        enrollmentBatch: editing.enrollmentBatch || "",
      };
      const res = await updateUser(editing._id, updates);
      setUsers(users.map((u) => (u._id === editing._id ? res.data : u)));
      setEditing(null);
      alert("✅ Updated");
    } catch (err) {
      alert("❌ " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const filtered = users.filter(
    (u) =>
      (u.nameEnglish || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>Verified Users ({users.length})</h2>
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {loading ? (
        <div
          style={{ textAlign: "center", padding: "40px", color: "var(--gold)" }}
        >
          Loading...
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#ef4444" }}>
          ❌ {error}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Roll No.</th>
                <th>UIN / PF No.</th>
                <th>Registration No</th>
                <th>Enrollment No.</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Designation / Rank</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Zone</th>
                <th>Class</th>
                <th>Category</th>
                <th>Verified By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u._id}>
                  <td>{i + 1}</td>
                  <td>{u.traineeRollNumber || "-"}</td>
                  <td>{u.rollNumber || "-"}</td>
                  <td>{u.registrationNumber || "—"}</td>
                  <td>{u.enrollmentNumber || "—"}</td>
                  <td>
                    {u.photo ? (
                      <img
                        src={u.photo}
                        alt={`${u.nameEnglish || "Trainee"} photo`}
                        style={{
                          width: "44px",
                          height: "44px",
                          objectFit: "cover",
                          borderRadius: "50%",
                        }}
                      />
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>{u.nameEnglish || "-"}</td>
                  <td>{u.rank || "-"}</td>
                  <td>{u.mobileNumber || "-"}</td>
                  <td>{u.email || "-"}</td>
                  <td>{u.zone || "-"}</td>
                  <td>{getClassName(u.classId?._id || u.classId)}</td>
                  <td>{u.category || "-"}</td>
                  <td>{u.verifiedBy || "-"}</td>
                  <td className="action-cell">
                    <button className="btn-edit" onClick={() => handleEdit(u)}>
                      Edit
                    </button>
                    <button
                      className="btn-block"
                      onClick={() => handleBlock(u._id, u.nameEnglish)}
                    >
                      Block
                    </button>
                    <button
                      type="button"
                      className="table-action"
                      onClick={() => handleIssueCredentials(u)}
                      disabled={issuingUserId === u._id}
                    >
                      {issuingUserId === u._id
                        ? "Issuing..."
                        : "Issue ID & password"}
                    </button>
                    <button
                      type="button"
                      className="table-action"
                      onClick={() => handleViewDocuments(u)}
                    >
                      Documents
                    </button>
                    {!u.traineeRollNumber && (
                      <button
                        type="button"
                        className="table-action"
                        onClick={() => handleGenerateRollNumber(u)}
                        disabled={generatingRollNumberId === u._id}
                      >
                        {generatingRollNumberId === u._id
                          ? "Generating..."
                          : "Generate Roll No."}
                      </button>
                    )}
                    {!u.enrollmentNumber && (
                      <button
                        type="button"
                        className="table-action"
                        onClick={() => handleAssignEnrollmentNumber(u)}
                        disabled={assigningEnrollmentId === u._id}
                      >
                        {assigningEnrollmentId === u._id
                          ? "Assigning..."
                          : "Assign Enrollment No."}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="15" className="empty-row">
                    No verified users
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="modal-overlay" onClick={() => setEditing(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Edit — {editing.nameEnglish}</h3>
            <input
              value={editing.nameEnglish || ""}
              onChange={(e) =>
                setEditing({ ...editing, nameEnglish: e.target.value })
              }
              placeholder="Name (English)"
            />
            <label htmlFor="verified-user-father">Father&apos;s name</label>
            <input
              id="verified-user-father"
              value={editing.fatherNameEnglish || ""}
              onChange={(e) =>
                setEditing({ ...editing, fatherNameEnglish: e.target.value })
              }
              placeholder="Father's name"
            />
            <label htmlFor="verified-user-dob">Date of birth</label>
            <input
              id="verified-user-dob"
              type="date"
              value={editing.dateOfBirth || ""}
              onChange={(e) =>
                setEditing({ ...editing, dateOfBirth: e.target.value })
              }
            />
            <label htmlFor="verified-user-rank">Designation / Rank</label>
            <input
              id="verified-user-rank"
              value={editing.rank || ""}
              onChange={(e) =>
                setEditing({ ...editing, rank: e.target.value })
              }
              placeholder="Designation / Rank"
            />
            <label htmlFor="verified-user-qualification">
              Educational qualification
            </label>
            <textarea
              id="verified-user-qualification"
              value={editing.educationalQualification || ""}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  educationalQualification: e.target.value,
                })
              }
              placeholder="Educational qualification"
            />
            <label htmlFor="verified-user-battalion">RPSF Battalion</label>
            <input
              id="verified-user-battalion"
              value={editing.battalion || ""}
              onChange={(e) =>
                setEditing({ ...editing, battalion: e.target.value })
              }
              placeholder="RPSF Battalion"
            />
            <label htmlFor="verified-user-employee-number">
              Employee Number
            </label>
            <input
              id="verified-user-employee-number"
              value={editing.employeeNumber || ""}
              onChange={(e) =>
                setEditing({ ...editing, employeeNumber: e.target.value })
              }
              placeholder="Employee Number"
            />
            <input
              value={editing.mobileNumber || ""}
              onChange={(e) =>
                setEditing({ ...editing, mobileNumber: e.target.value })
              }
              placeholder="Mobile"
            />
            <input
              value={editing.email || ""}
              onChange={(e) =>
                setEditing({ ...editing, email: e.target.value })
              }
              placeholder="Email"
            />
            <input
              value={editing.presentAddress || ""}
              onChange={(e) =>
                setEditing({ ...editing, presentAddress: e.target.value })
              }
              placeholder="Address"
            />
            <label htmlFor="verified-user-permanent-address">
              Permanent address
            </label>
            <textarea
              id="verified-user-permanent-address"
              value={editing.permanentAddress || ""}
              onChange={(e) =>
                setEditing({ ...editing, permanentAddress: e.target.value })
              }
              placeholder="Permanent address"
            />
            <input
              value={editing.zone || ""}
              onChange={(e) => setEditing({ ...editing, zone: e.target.value })}
              placeholder="Zone"
            />
            <label htmlFor="verified-user-class">Class</label>
            <select
              id="verified-user-class"
              value={editing.classId || ""}
              onChange={(e) => {
                const classId = e.target.value || "";
                const courseMatchesClass = courses.some(
                  (course) =>
                    course._id === editing.enrollmentCourseId &&
                    (course.classIds || []).some(
                      (assignedClassId) =>
                        (assignedClassId?._id || assignedClassId).toString() ===
                        classId,
                    ),
                );
                setEditing({
                  ...editing,
                  classId,
                  enrollmentCourseId: courseMatchesClass
                    ? editing.enrollmentCourseId
                    : "",
                });
              }}
            >
              <option value="">No class assigned</option>
              {classes.map((trainingClass) => (
                <option key={trainingClass._id} value={trainingClass._id}>
                  {trainingClass.name}
                  {trainingClass.isActive === false ? " (Inactive)" : ""}
                </option>
              ))}
            </select>
            <label htmlFor="verified-user-enrollment-number">
              Enrollment Number
            </label>
            <input
              id="verified-user-enrollment-number"
              value={editing.enrollmentNumber || ""}
              readOnly
              placeholder="Assigned automatically on verification"
            />
            <label htmlFor="verified-user-joining-date">Joining date</label>
            <input
              id="verified-user-joining-date"
              type="date"
              value={editing.joiningDate || ""}
              onChange={(e) =>
                setEditing({ ...editing, joiningDate: e.target.value })
              }
            />
            <label htmlFor="verified-user-enrollment-course">Course</label>
            <select
              id="verified-user-enrollment-course"
              value={editing.enrollmentCourseId || ""}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  enrollmentCourseId: e.target.value,
                })
              }
            >
              <option value="">No course assigned</option>
              {courses
                .filter((course) =>
                  (course.classIds || []).some(
                    (classId) =>
                      (classId?._id || classId).toString() ===
                      editing.classId?.toString(),
                  ),
                )
                .map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.name}
                  </option>
                ))}
            </select>
            <label htmlFor="verified-user-enrollment-batch">Batch</label>
            <input
              id="verified-user-enrollment-batch"
              value={editing.enrollmentBatch || ""}
              onChange={(e) =>
                setEditing({ ...editing, enrollmentBatch: e.target.value })
              }
              placeholder="Batch (optional)"
            />
            <div className="modal-actions">
              <button onClick={() => setEditing(null)} disabled={saving}>
                Cancel
              </button>
              <button className="primary" onClick={saveEdit} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
      {documentsModal && (
        <div
          className="modal-overlay"
          onClick={() => {
            setDocumentsModal(null);
            setDocumentsError("");
          }}
        >
          <div
            className="modal-box documents-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trainee-documents-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="trainee-documents-title">
              Documents — {documentsModal.name}
            </h3>
            {documentsLoading ? (
              <p>Loading documents...</p>
            ) : !documentsError && documentsModal.documents.length === 0 ? (
              <p>No documents uploaded.</p>
            ) : !documentsError ? (
              <div className="documents-list">
                {documentsModal.documents.map((document) => (
                  <div className="documents-list-item" key={document._id}>
                    <div>
                      <strong>{document.label || "Document"}</strong>
                      <span>
                        {document.originalName || "Unnamed file"}
                        {document.uploadedAt
                          ? ` · ${new Date(document.uploadedAt).toLocaleDateString()}`
                          : ""}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="table-action"
                      onClick={() => handleOpenTraineeDocument(document)}
                      disabled={openingDocumentId === document._id}
                    >
                      {openingDocumentId === document._id
                        ? "Opening..."
                        : "View"}
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
            {documentsError && (
              <p className="documents-error" role="alert">
                ❌ {documentsError}
              </p>
            )}
            <div className="modal-actions">
              <button
                type="button"
                onClick={() => {
                  setDocumentsModal(null);
                  setDocumentsError("");
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <CredentialReveal
        credentials={credentials}
        onClose={() => setCredentials(null)}
      />
    </div>
  );
}
