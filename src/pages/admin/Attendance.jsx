import { useEffect, useMemo, useState } from "react";
import {
  getAttendancePercentageReport,
  getAttendanceSheet,
  getMonthlyAttendanceReport,
  getAllCourses,
  getTrainingClasses,
  saveAttendance,
} from "../../utils/api.js";

const today = () => new Date().toISOString().slice(0, 10);
const thisMonth = () => today().slice(0, 7);
const attendanceStatuses = [
  { value: "present", label: "P", title: "Present" },
  { value: "absent", label: "A", title: "Absent" },
  { value: "leave", label: "L", title: "Leave" },
  { value: "half-day", label: "H", title: "Half day" },
];
const getReferenceId = (reference) =>
  reference?._id?.toString() || reference?.toString() || "";

export default function Attendance() {
  const [tab, setTab] = useState("daily");
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [classId, setClassId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [batch, setBatch] = useState("");
  const [date, setDate] = useState(today);
  const [month, setMonth] = useState(thisMonth);
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [rows, setRows] = useState([]);
  const [dailyLoaded, setDailyLoaded] = useState(false);
  const [reportLoaded, setReportLoaded] = useState(false);
  const [loadingReferences, setLoadingReferences] = useState(true);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getTrainingClasses(), getAllCourses()])
      .then(([classData, courseData]) => {
        if (!active) return;
        setClasses(classData);
        setCourses(courseData);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message || "Failed to load filters");
      })
      .finally(() => {
        if (active) setLoadingReferences(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const availableCourses = useMemo(
    () =>
      courses.filter((course) =>
        (course.classIds || []).some(
          (assignedClassId) => getReferenceId(assignedClassId) === classId,
        ),
      ),
    [courses, classId],
  );

  const filters = () => ({
    ...(classId ? { classId } : {}),
    ...(courseId ? { courseId } : {}),
    ...(batch.trim() ? { batch: batch.trim() } : {}),
  });

  const setAttendanceTab = (nextTab) => {
    setTab(nextTab);
    setRows([]);
    setDailyLoaded(false);
    setReportLoaded(false);
    setError("");
    setMessage("");
  };

  const loadDailySheet = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setDailyLoaded(false);
    setReportLoaded(false);
    try {
      const result = await getAttendanceSheet({ ...filters(), date });
      setRows(result.rows || []);
      setDailyLoaded(true);
    } catch (loadError) {
      setRows([]);
      setError(loadError.message || "Failed to load attendance sheet");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = (traineeId, status) => {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.trainee._id === traineeId
          ? {
              ...row,
              attendance: {
                ...(row.attendance || {}),
                status,
                leaveType: row.attendance?.leaveType || "",
                remark: row.attendance?.remark || "",
              },
            }
          : row,
      ),
    );
  };

  const updateLeaveType = (traineeId, leaveType) => {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.trainee._id === traineeId
          ? { ...row, attendance: { ...row.attendance, leaveType } }
          : row,
      ),
    );
  };

  const updateRemark = (traineeId, remark) => {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.trainee._id === traineeId
          ? {
              ...row,
              attendance: {
                ...(row.attendance || {}),
                remark,
              },
            }
          : row,
      ),
    );
  };

  const submitAttendance = async () => {
    const records = rows
      .filter(
        (row) =>
          row.attendance?.status || row.attendance?.remark?.trim(),
      )
      .map((row) => ({
        traineeId: row.trainee._id,
        status: row.attendance?.status || null,
        leaveType: row.attendance.leaveType || "",
        remark: row.attendance.remark || "",
      }));
    if (!records.length) {
      setError("Select an attendance status or enter a remark for at least one trainee.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      await saveAttendance({ ...filters(), date, records });
      const result = await getAttendanceSheet({ ...filters(), date });
      setRows(result.rows || []);
      setMessage(`Attendance saved for ${records.length} trainee(s).`);
    } catch (saveError) {
      setError(saveError.message || "Failed to save attendance");
    } finally {
      setSaving(false);
    }
  };

  const loadReport = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setRows([]);
    setDailyLoaded(false);
    setReportLoaded(false);
    try {
      const result =
        tab === "monthly"
          ? await getMonthlyAttendanceReport({ ...filters(), month })
          : await getAttendancePercentageReport({ ...filters(), from, to });
      setRows(result.rows || []);
      setReportLoaded(true);
    } catch (loadError) {
      setError(loadError.message || "Failed to load attendance report");
    } finally {
      setLoading(false);
    }
  };

  const printReport = () => {
    if (reportLoaded && rows.length) window.print();
  };

  const getClassName = (id) =>
    classes.find((trainingClass) => trainingClass._id === id)?.name || "";
  const getCourseName = (id) =>
    courses.find((course) => course._id === id)?.name || "";

  return (
    <section className="education-page attendance-page">
      <header className="page-heading attendance-heading">
        <div>
          <p className="eyebrow">User Management</p>
          <h2>Attendance Management</h2>
          <p>Mark daily attendance and review trainee attendance reports.</p>
        </div>
      </header>

      <div className="attendance-tabs" role="tablist" aria-label="Attendance views">
        {[
          ["daily", "Daily Entry"],
          ["monthly", "Monthly Report"],
          ["percentage", "Percentage"],
        ].map(([value, label]) => (
          <button
            type="button"
            role="tab"
            aria-selected={tab === value}
            className={tab === value ? "active" : ""}
            key={value}
            onClick={() => setAttendanceTab(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <form className="education-panel attendance-filters" onSubmit={tab === "daily" ? loadDailySheet : loadReport}>
        <label>
          Class
          <select
            value={classId}
            disabled={loadingReferences}
            onChange={(event) => {
              const nextClassId = event.target.value;
              setClassId(nextClassId);
              if (
                !courses.some(
                  (course) =>
                    course._id === courseId &&
                    (course.classIds || []).some(
                      (assignedClassId) =>
                        getReferenceId(assignedClassId) === nextClassId,
                    ),
                )
              ) {
                setCourseId("");
              }
              setRows([]);
              setDailyLoaded(false);
              setReportLoaded(false);
            }}
          >
            <option value="">All classes</option>
            {classes.map((trainingClass) => (
              <option key={trainingClass._id} value={trainingClass._id}>
                {trainingClass.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Course
          <select
            value={courseId}
            disabled={loadingReferences || !classId}
            onChange={(event) => {
              setCourseId(event.target.value);
              setRows([]);
              setDailyLoaded(false);
              setReportLoaded(false);
            }}
          >
            <option value="">
              {classId ? "All courses" : "Choose a class first"}
            </option>
            {availableCourses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Batch <span className="attendance-optional">(optional)</span>
          <input
            value={batch}
            onChange={(event) => {
              setBatch(event.target.value);
              setRows([]);
              setDailyLoaded(false);
              setReportLoaded(false);
            }}
            placeholder="Enter batch"
          />
        </label>

        {tab === "daily" && (
          <label>
            Date
            <input
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setRows([]);
                setDailyLoaded(false);
              }}
              required
            />
          </label>
        )}
        {tab === "monthly" && (
          <label>
            Month
            <input
              type="month"
              value={month}
              onChange={(event) => {
                setMonth(event.target.value);
                setRows([]);
                setReportLoaded(false);
              }}
              required
            />
          </label>
        )}
        {tab === "percentage" && (
          <>
            <label>
              From
              <input
                type="date"
                value={from}
                onChange={(event) => {
                  setFrom(event.target.value);
                  setRows([]);
                  setReportLoaded(false);
                }}
                required
              />
            </label>
            <label>
              To
              <input
                type="date"
                value={to}
                onChange={(event) => {
                  setTo(event.target.value);
                  setRows([]);
                  setReportLoaded(false);
                }}
                required
              />
            </label>
          </>
        )}

        <button
          type="submit"
          className="primary attendance-load-button"
          disabled={loading || loadingReferences}
        >
          {loading
            ? "Loading..."
            : tab === "daily"
              ? "Load Sheet"
              : "Generate Report"}
        </button>
      </form>

      {loadingReferences && <p className="attendance-state">Loading classes and courses...</p>}
      {error && <p className="form-message attendance-error">{error}</p>}
      {message && <p className="form-message attendance-success">{message}</p>}

      {tab === "daily" && rows.length > 0 && (
        <section className="education-panel attendance-results">
          <div className="attendance-result-heading">
            <div>
              <h3>Daily Attendance</h3>
              <p>
                {date} · {getClassName(classId) || "All classes"}
                {courseId ? ` · ${getCourseName(courseId)}` : ""}
                {batch.trim() ? ` · ${batch.trim()}` : ""}
              </p>
            </div>
            <button
              type="button"
              className="primary"
              onClick={submitAttendance}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Attendance"}
            </button>
          </div>
          <div className="education-table-wrap">
            <table className="education-table attendance-table">
              <thead>
                <tr>
                  <th>Trainee</th>
                  <th>Roll No.</th>
                  <th>Registration No.</th>
                  <th>Class / Course / Batch</th>
                  <th>Status</th>
                  <th>Leave type</th>
                  <th>Remark</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ trainee, attendance }) => (
                  <tr key={trainee._id}>
                    <td>{trainee.nameEnglish || "—"}</td>
                    <td>{trainee.traineeRollNumber || "—"}</td>
                    <td>{trainee.registrationNumber || "—"}</td>
                    <td>
                      {[trainee.className, trainee.courseName, trainee.batch]
                        .filter(Boolean)
                        .join(" / ") || "—"}
                    </td>
                    <td>
                      <div className="attendance-status-buttons">
                        {attendanceStatuses.map((status) => (
                          <button
                            type="button"
                            key={status.value}
                            title={status.title}
                            aria-label={`${status.title}: ${trainee.nameEnglish || "trainee"}`}
                            aria-pressed={attendance?.status === status.value}
                            className={`attendance-status ${status.value} ${attendance?.status === status.value ? "selected" : ""}`}
                            onClick={() =>
                              updateStatus(trainee._id, status.value)
                            }
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td>
                      {attendance?.status === "leave" ? (
                        <input
                          className="attendance-leave-input"
                          aria-label={`Leave type: ${trainee.nameEnglish || "trainee"}`}
                          value={attendance.leaveType || ""}
                          onChange={(event) =>
                            updateLeaveType(trainee._id, event.target.value)
                          }
                          placeholder="Optional"
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <input
                        className="attendance-remark-input"
                        aria-label={`Remark: ${trainee.nameEnglish || "trainee"}`}
                        value={attendance?.remark || ""}
                        onChange={(event) =>
                          updateRemark(trainee._id, event.target.value)
                        }
                        placeholder="Optional remark"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab !== "daily" && reportLoaded && (
        <section className="education-panel attendance-results attendance-print-area">
          <div className="attendance-result-heading">
            <div>
              <h3>
                {tab === "monthly" ? "Monthly Attendance Report" : "Attendance Percentage Report"}
              </h3>
              <p>
                {tab === "monthly" ? month : `${from} to ${to}`}
                {" · "}
                {getClassName(classId) || "All classes"}
                {courseId ? ` · ${getCourseName(courseId)}` : ""}
                {batch.trim() ? ` · ${batch.trim()}` : ""}
              </p>
            </div>
            {rows.length > 0 && (
              <button type="button" className="primary attendance-print-button" onClick={printReport}>
                Print / Save PDF
              </button>
            )}
          </div>
          {rows.length === 0 ? (
            <p className="attendance-empty">No trainees found.</p>
          ) : (
            <div className="education-table-wrap">
              <table className="education-table attendance-table">
                <thead>
                  <tr>
                    <th>Trainee</th>
                    <th>Roll No.</th>
                    <th>Registration No.</th>
                    <th>Class / Course / Batch</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Leave</th>
                    <th>Half day</th>
                    <th>Attendance %</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ trainee, present, absent, leave, halfDay, percentage }) => (
                    <tr key={trainee._id}>
                      <td>{trainee.nameEnglish || "—"}</td>
                      <td>{trainee.traineeRollNumber || "—"}</td>
                      <td>{trainee.registrationNumber || "—"}</td>
                      <td>
                        {[trainee.className, trainee.courseName, trainee.batch]
                          .filter(Boolean)
                          .join(" / ") || "—"}
                      </td>
                      <td>{present}</td>
                      <td>{absent}</td>
                      <td>{leave}</td>
                      <td>{halfDay}</td>
                      <td>{percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="attendance-report-note">
                Attendance percentage counts half days as 0.5 present days;
                leave days are excluded.
              </p>
            </div>
          )}
        </section>
      )}

      {tab === "daily" && !loading && rows.length === 0 && !error && (
        <p className="attendance-empty">
          {dailyLoaded
            ? "No trainees found for the selected filters."
            : "Load a date to view its attendance sheet."}
        </p>
      )}
    </section>
  );
}
