import { useEffect, useMemo, useState } from "react";
import {
  getAdminExams,
  getAdminRollList,
  getAllCourses,
  getTrainingClasses,
} from "../../utils/api.js";

const getReferenceId = (reference) =>
  reference?._id?.toString() || reference?.toString() || "";

export default function RollList() {
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [exams, setExams] = useState([]);
  const [filters, setFilters] = useState({
    classId: "",
    courseId: "",
    batch: "",
    examId: "",
  });
  const [trainees, setTrainees] = useState([]);
  const [referencesLoading, setReferencesLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFilters = async () => {
      setReferencesLoading(true);
      setError("");
      try {
        const [classData, courseData, examData] = await Promise.all([
          getTrainingClasses(),
          getAllCourses(),
          getAdminExams(),
        ]);
        setClasses(classData);
        setCourses(courseData);
        setExams(examData);
      } catch (loadError) {
        setError(loadError.message || "Failed to load roll list filters");
      } finally {
        setReferencesLoading(false);
      }
    };
    loadFilters();
  }, []);

  const availableCourses = useMemo(
    () =>
      courses.filter((course) =>
        (course.classIds || []).some(
          (assignedClassId) =>
            getReferenceId(assignedClassId) === filters.classId,
        ),
      ),
    [courses, filters.classId],
  );

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setTrainees([]);
    setHasGenerated(false);
    setError("");
  };

  const selectExam = (examId) => {
    const exam = exams.find((item) => item._id === examId);
    setFilters((current) => ({
      ...current,
      examId,
      classId: exam ? getReferenceId(exam.classId) : current.classId,
      courseId: exam ? getReferenceId(exam.courseId) : current.courseId,
    }));
    setTrainees([]);
    setHasGenerated(false);
    setError("");
  };

  const generateList = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setTrainees([]);
    try {
      const data = await getAdminRollList(filters);
      setTrainees(data);
      setHasGenerated(true);
    } catch (loadError) {
      setError(loadError.message || "Failed to generate roll list");
      setHasGenerated(false);
    } finally {
      setLoading(false);
    }
  };

  const openPrintDialog = () => {
    if (!hasGenerated || trainees.length === 0) return;
    const previousTitle = document.title;
    document.title = "RPSF Trainee Roll List";
    window.print();
    window.setTimeout(() => {
      document.title = previousTitle;
    }, 1000);
  };

  const getClassName = (id) =>
    classes.find((item) => item._id === id)?.name || "";
  const getCourseName = (id) =>
    courses.find((item) => item._id === id)?.name || "";

  return (
    <section className="education-page roll-list-page">
      <div className="page-heading roll-list-controls">
        <div>
          <p className="eyebrow">User Management</p>
          <h2>Trainee Roll List</h2>
          <p>Generate, print, or save a filtered list of verified trainees.</p>
        </div>
      </div>

      <form className="education-panel roll-list-filters" onSubmit={generateList}>
        <label>
          Class
          <select
            value={filters.classId}
            onChange={(event) => {
              const classId = event.target.value;
              const courseStillMatches = courses.some(
                (course) =>
                  course._id === filters.courseId &&
                  (course.classIds || []).some(
                    (assignedClassId) =>
                      getReferenceId(assignedClassId) === classId,
                  ),
              );
              setFilters((current) => ({
                ...current,
                classId,
                courseId: courseStillMatches ? current.courseId : "",
              }));
              setTrainees([]);
              setHasGenerated(false);
              setError("");
            }}
            disabled={referencesLoading || Boolean(filters.examId)}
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
            value={filters.courseId}
            onChange={(event) => updateFilter("courseId", event.target.value)}
            disabled={
              referencesLoading ||
              !filters.classId ||
              Boolean(filters.examId)
            }
          >
            <option value="">
              {filters.classId ? "All courses" : "Choose a class first"}
            </option>
            {availableCourses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Batch <span className="roll-list-optional">(optional)</span>
          <input
            type="text"
            value={filters.batch}
            onChange={(event) => updateFilter("batch", event.target.value)}
            placeholder="Enter batch"
          />
        </label>

        <label>
          Exam <span className="roll-list-optional">(approved only)</span>
          <select
            value={filters.examId}
            onChange={(event) => selectExam(event.target.value)}
            disabled={referencesLoading}
          >
            <option value="">All trainees</option>
            {exams.map((exam) => (
              <option key={exam._id} value={exam._id}>
                {exam.title}
                {exam.examType ? ` (${exam.examType})` : ""}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="primary roll-list-generate"
          disabled={referencesLoading || loading}
        >
          {loading ? "Generating..." : "Generate List"}
        </button>
      </form>

      {referencesLoading && <p className="roll-list-status">Loading filters...</p>}
      {error && <p className="form-message roll-list-error">❌ {error}</p>}

      {hasGenerated && trainees.length > 0 && (
        <div className="roll-list-actions roll-list-controls">
          <p>{trainees.length} trainee(s) found.</p>
          <div>
            <button type="button" onClick={openPrintDialog}>
              Download PDF
            </button>
            <button type="button" className="primary" onClick={openPrintDialog}>
              Print
            </button>
          </div>
          <small>To download a PDF, choose “Save as PDF” in the print dialog.</small>
        </div>
      )}

      {hasGenerated && trainees.length === 0 && (
        <div className="education-panel roll-list-empty">No trainees found.</div>
      )}

      {hasGenerated && trainees.length > 0 && (
        <div className="education-panel roll-list-print-area">
          <div className="roll-list-print-heading">
            <h2>RPSF Training Centre — Trainee Roll List</h2>
            <p>
              Class: {filters.examId ? getClassName(filters.classId) : filters.classId ? getClassName(filters.classId) : "All classes"}
              {" | "}
              Course: {filters.examId ? getCourseName(filters.courseId) : filters.courseId ? getCourseName(filters.courseId) : "All courses"}
              {filters.batch.trim() ? ` | Batch: ${filters.batch.trim()}` : ""}
            </p>
            {filters.examId && (
              <p>
                Exam: {exams.find((exam) => exam._id === filters.examId)?.title || ""}
              </p>
            )}
          </div>
          <div className="education-table-wrap roll-list-table-wrap">
            <table className="education-table roll-list-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Roll No.</th>
                  <th>UIN / PF No.</th>
                  <th>Registration No.</th>
                  <th>Enrollment No.</th>
                  <th>Name</th>
                  <th>Designation / Rank</th>
                  <th>Battalion</th>
                  <th>Employee No.</th>
                  <th>Mobile</th>
                  <th>Class</th>
                  <th>Course</th>
                  <th>Batch</th>
                </tr>
              </thead>
              <tbody>
                {trainees.map((trainee, index) => (
                  <tr
                    key={`${trainee.registrationNumber || trainee.nameEnglish}-${index}`}
                  >
                    <td>{index + 1}</td>
                    <td>{trainee.traineeRollNumber || "—"}</td>
                    <td>{trainee.rollNumber || "—"}</td>
                    <td>{trainee.registrationNumber || "—"}</td>
                    <td>{trainee.enrollmentNumber || "—"}</td>
                    <td>{trainee.nameEnglish || "—"}</td>
                    <td>{trainee.rank || "—"}</td>
                    <td>{trainee.battalion || "—"}</td>
                    <td>{trainee.employeeNumber || "—"}</td>
                    <td>{trainee.mobileNumber || "—"}</td>
                    <td>{trainee.className || "—"}</td>
                    <td>{trainee.courseName || "—"}</td>
                    <td>{trainee.enrollmentBatch || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
