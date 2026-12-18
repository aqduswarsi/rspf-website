import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import UserSidebar from "../../components/user/UserSidebar";
import UserTopbar from "../../components/user/UserTopbar";
import ExamRegistrationForms from "../../components/user/ExamRegistrationForms";
import {
  getUserExamRegistrationForms,
  getUserProfile,
  submitUserExamRegistration,
} from "../../utils/api.js";

export default function UserExamForm() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [forms, setForms] = useState([]);
  const [traineeName, setTraineeName] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [details, setDetails] = useState({});
  const [savingId, setSavingId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let requestId = 0;
    const loadForms = async () => {
      const id = ++requestId;
      setLoading(true);
      try {
        const [data, profile] = await Promise.all([
          getUserExamRegistrationForms(),
          getUserProfile().catch(() => ({})),
        ]);
        if (id !== requestId) return;
        setError("");
        setTraineeName(data.traineeName || profile.nameEnglish || "");
        setRegistrationNumber(data.registrationNumber || "");
        setRollNumber(data.traineeRollNumber || profile.traineeRollNumber || "");
        setForms((data.forms || []).filter(
          (form) => form.windowOpen || form.registration?.status,
        ));
      } catch (loadError) {
        if (id === requestId) setError(loadError.message || "Failed to load exam forms");
      } finally {
        if (id === requestId) setLoading(false);
      }
    };
    loadForms();
    window.addEventListener("focus", loadForms);
    return () => {
      requestId++;
      window.removeEventListener("focus", loadForms);
    };
  }, []);

  const submitRegistration = async (form) => {
    const formId = String(form.examId);
    setSavingId(formId);
    setMessage("");
    try {
      const text = details[formId] ?? form.registration?.otherDetails ?? "";
      const result = await submitUserExamRegistration(form.examId, text);
      setForms((current) =>
        current.map((item) =>
          String(item.examId) === formId
            ? {
                ...item,
                registration: {
                  status: "pending",
                  otherDetails: text,
                  adminNote: "",
                },
              }
            : item,
        ),
      );
      setMessage(result.message || "Registration submitted.");
    } catch (submitError) {
      setMessage(`❌ ${submitError.message}`);
    } finally {
      setSavingId("");
    }
  };

  return (
    <div className="admin-layout">
      <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="admin-main">
        <UserTopbar onMenuClick={() => setSidebarOpen((open) => !open)} />
        <main className="admin-content">
          {loading ? (
            <p style={{ padding: "60px", textAlign: "center" }}>
              Loading exam forms…
            </p>
          ) : error ? (
            <p className="form-error" role="alert">
              {error}
            </p>
          ) : (
            <>
              <ExamRegistrationForms
                forms={forms}
                traineeName={traineeName}
                registrationNumber={registrationNumber}
                rollNumber={rollNumber}
                details={details}
                onDetailsChange={(examId, value) =>
                  setDetails((current) => ({ ...current, [examId]: value }))
                }
                savingId={savingId}
                message={message}
                onSubmit={submitRegistration}
              />
              <p>
                <Link to="/user/course/exam">← Go to Exams</Link>
              </p>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
