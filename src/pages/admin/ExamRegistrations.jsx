import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  bulkApproveExamRegistrations,
  getAdminExamRegistrations,
  getAdminExams,
  reviewAdminExamRegistration,
} from "../../utils/api.js";

export default function ExamRegistrations() {
  const { onRegistrationReview } = useOutletContext();
  const [exams, setExams] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [examId, setExamId] = useState("");
  const [status, setStatus] = useState("pending");
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadRegistrations = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAdminExamRegistrations({ examId, status });
      setRegistrations(data);
      setSelectedIds([]);
    } catch (loadError) {
      setError(loadError.message || "Failed to load exam registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAdminExams()
      .then(setExams)
      .catch((loadError) =>
        setError(loadError.message || "Failed to load exams"),
      );
  }, []);

  useEffect(() => {
    loadRegistrations();
  }, [examId, status]);

  const review = async (id, nextStatus) => {
    setSaving(true);
    setMessage("");
    try {
      await reviewAdminExamRegistration(id, nextStatus);
      onRegistrationReview();
      setMessage(`Registration ${nextStatus}.`);
      await loadRegistrations();
    } catch (reviewError) {
      setError(reviewError.message || "Failed to update registration");
    } finally {
      setSaving(false);
    }
  };

  const bulkApprove = async () => {
    if (!selectedIds.length) return;
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const result = await bulkApproveExamRegistrations(selectedIds);
      onRegistrationReview();
      const failedCount = result.failed?.length || 0;
      const failures =
        result.failed?.map((item) => item.error).filter(Boolean) || [];
      setMessage(
        `${result.approved?.length || 0} approved` +
          (failedCount ? `; ${failedCount} could not be approved.` : "."),
      );
      await loadRegistrations();
      if (failures.length) setError(failures.join(" "));
    } catch (reviewError) {
      setError(reviewError.message || "Failed to approve registrations");
    } finally {
      setSaving(false);
    }
  };

  const toggleSelected = (id) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section className="education-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Exam Management</p>
          <h2>Exam Registrations</h2>
          <p>Review applications for exams with registration approval enabled.</p>
        </div>
      </div>

      <div className="education-panel">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <label>
            Exam
            <select
              value={examId}
              onChange={(event) => setExamId(event.target.value)}
              aria-label="Filter registrations by exam"
            >
              <option value="">All exams</option>
              {exams.map((exam) => (
                <option key={exam._id} value={exam._id}>
                  {exam.title}
                  {exam.examType ? ` (${exam.examType})` : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              aria-label="Filter registrations by status"
            >
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </label>
          {status === "pending" && (
            <button
              type="button"
              className="primary"
              disabled={saving || selectedIds.length === 0}
              onClick={bulkApprove}
            >
              {saving
                ? "Processing..."
                : `Approve selected (${selectedIds.length})`}
            </button>
          )}
        </div>

        {message && <p className="form-message">{message}</p>}
        {error && <p className="form-message">❌ {error}</p>}

        {loading ? (
          <p style={{ padding: "20px" }}>Loading registrations...</p>
        ) : registrations.length === 0 ? (
          <p style={{ padding: "20px" }}>No registrations match these filters.</p>
        ) : (
          <div className="education-table-wrap">
            <table className="education-table">
              <thead>
                <tr>
                  {status === "pending" && <th>Select</th>}
                  <th>Trainee</th>
                  <th>Registration Number</th>
                  <th>Exam</th>
                  <th>Course</th>
                  <th>Type</th>
                  <th>Exam Date</th>
                  <th>Other Details</th>
                  <th>Status</th>
                  {status === "pending" && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {registrations.map((registration) => (
                  <tr key={registration._id}>
                    {status === "pending" && (
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(registration._id)}
                          onChange={() => toggleSelected(registration._id)}
                          aria-label={`Select ${registration.traineeName}`}
                          disabled={saving}
                        />
                      </td>
                    )}
                    <td>{registration.traineeName || "—"}</td>
                    <td>{registration.registrationNumber || "—"}</td>
                    <td>{registration.examId?.title || "Exam unavailable"}</td>
                    <td>{registration.courseName || "—"}</td>
                    <td>{registration.examType || "—"}</td>
                    <td>
                      {registration.examDate
                        ? new Date(registration.examDate).toLocaleString()
                        : "—"}
                    </td>
                    <td>{registration.otherDetails || "—"}</td>
                    <td>{registration.status}</td>
                    {status === "pending" && (
                      <td>
                        {registration.status === "pending" && (
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              type="button"
                              className="primary"
                              disabled={saving}
                              onClick={() =>
                                review(registration._id, "approved")
                              }
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              className="table-action"
                              disabled={saving}
                              onClick={() =>
                                review(registration._id, "rejected")
                              }
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
