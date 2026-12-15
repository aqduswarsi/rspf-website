import { useEffect, useState } from "react";
import {
  getMeritReport,
  getSubjectWiseReport,
  getAdminExams,
  getTrainingClasses,
  getAllCourses,
} from "../../utils/api";

export default function ResultReports() {
  const [tab, setTab] = useState("merit");
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);

  const [examId, setExamId] = useState("");
  const [classId, setClassId] = useState("");
  const [courseId, setCourseId] = useState("");

  const [rows, setRows] = useState([]);
  const [subjectExamTitle, setSubjectExamTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [ex, cl, cr] = await Promise.all([
          getAdminExams().catch(() => []),
          getTrainingClasses().catch(() => []),
          getAllCourses().catch(() => []),
        ]);
        setExams(Array.isArray(ex) ? ex : ex?.data || []);
        setClasses(Array.isArray(cl) ? cl : cl?.data || []);
        setCourses(Array.isArray(cr) ? cr : cr?.data || []);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const loadMerit = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getMeritReport({
        ...(examId ? { examId } : {}),
        ...(classId ? { classId } : {}),
        ...(courseId ? { courseId } : {}),
      });
      setRows(data.rows || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const loadSubject = async () => {
    if (!examId) {
      setError("Subject-wise ke liye Exam select karo");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await getSubjectWiseReport({ examId });
      setSubjectExamTitle(data.examTitle || "");
      setRows(data.rows || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="education-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">EXAM MANAGEMENT</p>
          <h2>Result Reports</h2>
          <p>Merit list &amp; subject-wise performance</p>
        </div>
      </div>

      <div
        className="education-panel"
        style={{ padding: "20px", marginBottom: "20px" }}
      >
        {/* Tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          <button
            className={tab === "merit" ? "primary" : ""}
            onClick={() => {
              setTab("merit");
              setRows([]);
              setError("");
            }}
            style={{
              padding: "10px 18px",
              border: "1px solid var(--line)",
              borderRadius: "6px",
              background: tab === "merit" ? "var(--signal)" : "#fff",
              color: tab === "merit" ? "#fff" : "var(--navy)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Merit List
          </button>
          <button
            className={tab === "subject" ? "primary" : ""}
            onClick={() => {
              setTab("subject");
              setRows([]);
              setError("");
            }}
            style={{
              padding: "10px 18px",
              border: "1px solid var(--line)",
              borderRadius: "6px",
              background: tab === "subject" ? "var(--signal)" : "#fff",
              color: tab === "subject" ? "#fff" : "var(--navy)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Subject-wise
          </button>
        </div>

        {/* Filters */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "14px",
            alignItems: "end",
          }}
        >
          <label
            style={{
              display: "grid",
              gap: "6px",
              color: "var(--navy)",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Exam
            <select
              value={examId}
              onChange={(e) => setExamId(e.target.value)}
              style={{
                padding: "10px",
                border: "1px solid var(--line)",
                borderRadius: "6px",
                background: "#fff",
                color: "var(--ink)",
              }}
            >
              <option value="">Select Exam</option>
              {exams.map((ex) => (
                <option key={ex._id} value={ex._id}>
                  {ex.title}
                </option>
              ))}
            </select>
          </label>

          {tab === "merit" && (
            <>
              <label
                style={{
                  display: "grid",
                  gap: "6px",
                  color: "var(--navy)",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                Class
                <select
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  style={{
                    padding: "10px",
                    border: "1px solid var(--line)",
                    borderRadius: "6px",
                    background: "#fff",
                    color: "var(--ink)",
                  }}
                >
                  <option value="">All Classes</option>
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label
                style={{
                  display: "grid",
                  gap: "6px",
                  color: "var(--navy)",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                Course
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  style={{
                    padding: "10px",
                    border: "1px solid var(--line)",
                    borderRadius: "6px",
                    background: "#fff",
                    color: "var(--ink)",
                  }}
                >
                  <option value="">All Courses</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
          {tab === "merit" && (
            <button
              onClick={loadMerit}
              disabled={loading}
              style={{
                padding: "11px 20px",
                border: "none",
                borderRadius: "6px",
                background: "var(--signal)",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {loading ? "Loading..." : "Generate Merit List"}
            </button>
          )}
          {tab === "subject" && (
            <button
              onClick={loadSubject}
              disabled={loading}
              style={{
                padding: "11px 20px",
                border: "none",
                borderRadius: "6px",
                background: "var(--signal)",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {loading ? "Loading..." : "Generate Subject Report"}
            </button>
          )}
          <button
            onClick={() => window.print()}
            disabled={rows.length === 0}
            style={{
              padding: "11px 20px",
              border: "1px solid var(--navy)",
              borderRadius: "6px",
              background: "#fff",
              color: "var(--navy)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Print / Save PDF
          </button>
        </div>

        {error && (
          <p style={{ color: "#b91c1c", marginTop: "14px" }}>{error}</p>
        )}
      </div>

      {/* Merit Table */}
      {tab === "merit" && rows.length > 0 && (
        <div
          className="education-panel result-reports-print-area"
          style={{ overflowX: "auto" }}
        >
          <div
            className="roll-list-print-heading"
            style={{ padding: "18px 18px 0" }}
          >
            <h2>Merit List</h2>
            <p>Ranked by total score</p>
          </div>
          <table className="education-table" style={{ minWidth: "1000px" }}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Roll No</th>
                <th>Enrollment No</th>
                <th>Name</th>
                <th>Exam</th>
                <th>Course</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.rank}</td>
                  <td>{r.rollNo}</td>
                  <td>{r.enrollmentNo}</td>
                  <td>{r.name}</td>
                  <td>{r.exam}</td>
                  <td>{r.course}</td>
                  <td>
                    {r.totalScore}/{r.maxScore}
                  </td>
                  <td>{r.percentage}%</td>
                  <td
                    style={{
                      color:
                        r.status === "Pass"
                          ? "#15803d"
                          : r.status === "Fail"
                            ? "#b91c1c"
                            : "var(--muted)",
                      fontWeight: 600,
                    }}
                  >
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Subject Table */}
      {tab === "subject" && rows.length > 0 && (
        <div
          className="education-panel result-reports-print-area"
          style={{ overflowX: "auto" }}
        >
          <div
            className="roll-list-print-heading"
            style={{ padding: "18px 18px 0" }}
          >
            <h2>Subject-wise Report</h2>
            {subjectExamTitle && <p>{subjectExamTitle}</p>}
          </div>
          <table className="education-table" style={{ minWidth: "700px" }}>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Total Questions</th>
                <th>Attempted</th>
                <th>Correct</th>
                <th>Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.subject}</td>
                  <td>{r.totalQuestions}</td>
                  <td>{r.attempted}</td>
                  <td>{r.correct}</td>
                  <td>{r.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rows.length === 0 && !loading && !error && (
        <div
          className="education-panel"
          style={{
            padding: "40px",
            textAlign: "center",
            color: "var(--muted)",
          }}
        >
          Filter select karke "Generate" dabao.
        </div>
      )}
    </div>
  );
}
