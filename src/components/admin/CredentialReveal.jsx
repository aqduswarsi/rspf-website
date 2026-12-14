export default function CredentialReveal({ credentials, onClose }) {
  if (!credentials) return null;

  const issuedCredentials = Array.isArray(credentials)
    ? credentials
    : [credentials];

  return (
    <div
      className="modal-overlay credential-modal-overlay"
      onClick={onClose}
    >
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .credential-print-area,
          .credential-print-area * { visibility: visible !important; }
          .credential-modal-overlay {
            display: block !important;
            position: static !important;
            padding: 0 !important;
            background: #fff !important;
          }
          .credential-print-area {
            position: absolute !important;
            inset: 0 auto auto 0 !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            color: #111 !important;
            background: #fff !important;
            box-shadow: none !important;
          }
          .credential-print-area :is(h3, h4, p, strong, code) {
            color: #111 !important;
            background: transparent !important;
          }
          .credential-actions { display: none !important; }
        }
      `}</style>
      <div
        className="modal-box credential-print-area"
        role="dialog"
        aria-modal="true"
        aria-labelledby="issued-credentials-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="issued-credentials-title">Trainee Login Credentials</h3>
        <p>These temporary credentials are shown only once. Print or securely share them now.</p>
        {issuedCredentials.map((item) => (
          <section
            key={item.registrationNumber}
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              padding: "14px",
              margin: "12px 0",
            }}
          >
            {item.nameEnglish && <h4>{item.nameEnglish}</h4>}
            <p>
              <strong>Registration Number:</strong>{" "}
              <code>{item.registrationNumber}</code>
            </p>
            <p>
              <strong>Temporary Password:</strong>{" "}
              <code>{item.temporaryPassword}</code>
            </p>
          </section>
        ))}
        <div className="modal-actions credential-actions">
          <button type="button" onClick={() => window.print()}>
            Print
          </button>
          <button type="button" className="primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
