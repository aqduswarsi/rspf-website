import "./ExamRegistrationForms.css";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const STATUS_BADGE = {
  pending: { label: "Pending review", tone: "pending" },
  approved: { label: "Approved", tone: "approved" },
  rejected: { label: "Rejected", tone: "rejected" },
  open: { label: "Not applied", tone: "open" },
  closed: { label: "Closed", tone: "closed" },
};

const MAX_DETAILS = 2000;

export default function ExamRegistrationForms({
  forms,
  traineeName,
  registrationNumber,
  rollNumber,
  details,
  onDetailsChange,
  savingId,
  message,
  onSubmit,
}) {
  const missingNumber = !registrationNumber;
  const hasOpenForms = forms.some((form) => form.windowOpen);

  return (
    <section className="exform">
      <header className="exform-heading">
        <h2>Exam Registration Forms</h2>
        <p>
          Apply for exams that need approval. You can take such an exam only
          after your registration is approved.
        </p>
      </header>

      {missingNumber && (
        <p className="exform-alert exform-alert--error" role="alert">
          Your trainee profile does not have a registration number. Contact an
          administrator; you cannot apply for an exam until one is assigned.
        </p>
      )}

      {message && (
        <p
          className={`exform-alert ${
            message.includes("❌") ? "exform-alert--error" : "exform-alert--ok"
          }`}
          role="status"
        >
          {message.replace("❌", "").trim()}
        </p>
      )}

      {!hasOpenForms && (
        <div className="exform-empty">
          <strong>No exam form is open right now.</strong>
          <span>
            When the exam office opens registration for an exam of your class,
            the form will appear here.
          </span>
        </div>
      )}

      <div className="exform-list">
        {forms.map((form) => {
          const formId = String(form.examId);
          const status = form.registration?.status || "";
          const canEdit =
            form.windowOpen && (!status || status === "rejected");
          const badge =
            STATUS_BADGE[status] ||
            (form.windowOpen ? STATUS_BADGE.open : STATUS_BADGE.closed);
          const value =
            details[formId] ?? form.registration?.otherDetails ?? "";
          const saving = savingId === formId;

          return (
            <article key={formId} className="exform-card">
              <div className="exform-card-head">
                <div>
                  <h3>{form.title}</h3>
                  <p className="exform-course">
                    {form.courseName || "—"}
                    {form.examType && (
                      <span className="exform-type">{form.examType}</span>
                    )}
                  </p>
                </div>
                <span className={`exform-badge exform-badge--${badge.tone}`}>
                  {badge.label}
                </span>
              </div>

              <dl className="exform-facts">
                <div>
                  <dt>Trainee name</dt>
                  <dd>{traineeName || "—"}</dd>
                </div>
                <div>
                  <dt>Registration no.</dt>
                  <dd>{registrationNumber || "Not assigned"}</dd>
                </div>
                <div>
                  <dt>Roll no.</dt>
                  <dd>{rollNumber || "Not assigned"}</dd>
                </div>
                <div>
                  <dt>Exam date</dt>
                  <dd>{formatDate(form.examDate)}</dd>
                </div>
                <div>
                  <dt>Registration closes</dt>
                  <dd>{formatDate(form.registrationCloseAt)}</dd>
                </div>
              </dl>

              {status === "pending" && (
                <p className="exform-note exform-note--pending" role="status">
                  Your application is with the exam office. You can take the
                  exam once it is approved.
                </p>
              )}
              {status === "approved" && (
                <p className="exform-note exform-note--approved" role="status">
                  Approved. You may take this exam during its scheduled time.
                </p>
              )}
              {status === "rejected" && (
                <p className="exform-note exform-note--rejected" role="alert">
                  <strong>Rejected</strong>
                  {form.registration.adminNote
                    ? `: ${form.registration.adminNote}`
                    : "."}{" "}
                  {form.windowOpen
                    ? "You can correct your details and apply again."
                    : "Registration is closed, so you cannot apply again."}
                </p>
              )}
              {!status && !form.windowOpen && (
                <p className="exform-note exform-note--closed">
                  Registration for this exam is closed.
                </p>
              )}

              {canEdit && (
                <div className="exform-edit">
                  <label htmlFor={`registration-details-${formId}`}>
                    Other details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id={`registration-details-${formId}`}
                    value={value}
                    onChange={(event) =>
                      onDetailsChange(formId, event.target.value)
                    }
                    maxLength={MAX_DETAILS}
                    rows={3}
                    required
                    placeholder="Enter the details asked for this exam"
                    disabled={missingNumber}
                  />
                  <div className="exform-edit-foot">
                    <span className="exform-count">
                      {value.length}/{MAX_DETAILS}
                    </span>
                    <button
                      type="button"
                      className="exform-submit"
                      disabled={missingNumber || saving}
                      onClick={() => onSubmit(form)}
                    >
                      {saving
                        ? "Submitting…"
                        : status === "rejected"
                          ? "Resubmit registration"
                          : "Submit registration"}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
