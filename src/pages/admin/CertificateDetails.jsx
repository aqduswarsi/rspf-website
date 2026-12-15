import { useState } from "react";
import { numberMissingCertificates } from "../../utils/api.js";

export function NumberMissingButton({ certs, training, load, setMessage }) {
  const [busy, setBusy] = useState(false);
  const count = certs.filter(c => !c.certificateId?.trim()).length;

  async function assign() {
    if (!window.confirm(`Number all ${count} unnumbered ${training ? "training" : "completion"} certificates, including those hidden by filters?`)) return;
    setBusy(true);
    try {
      const total = await numberMissingCertificates(training);
      setMessage(`Assigned ${total} certificate numbers.`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      await load();
      setBusy(false);
    }
  }

  return (
    <button type="button" className="table-action" disabled={!count || busy} onClick={assign}>
      {busy ? "Numbering…" : `Number missing certificates (${count})`}
    </button>
  );
}

export function CertificateDetails({ cert, formatIssueDate, training }) {
  const start = Date.parse(cert.fromDate);
  const end = Date.parse(cert.toDate);
  const days = Math.floor((end - start) / 86400000) + 1;
  const duration = cert.duration || (days > 0 ? `${days} day${days === 1 ? "" : "s"}` : "Not recorded");
  const signatures = (cert.signatures || []).filter(s => s.image || s.officerName || s.rank);
  if (!signatures.length) signatures.push({});

  return (
    <>
      <div className="tc-footer" style={{ display: "flex", flexWrap: "wrap", gap: "0 24px", overflowWrap: "anywhere" }}>
        <p>Certificate No. <strong>{cert.certificateId?.trim() || "Unassigned"}</strong></p>
        <p>Duration: {duration}</p>
        <p>Date of Issue: {cert.dateOfIssue ? formatIssueDate(cert.dateOfIssue) : "Not recorded"}</p>
        {cert.place && <p>Place: {cert.place}</p>}
      </div>
      <div className="tc-signatures" style={{ paddingRight: cert.certificateId ? 90 : 0, marginTop: 14 }}>
        {signatures.slice(0, training ? 3 : 2).map((sig, i) => (
          <div key={i} className="tc-sign-slot">
            {sig.image && <img src={sig.image} alt="" className="tc-sign-img" />}
            {i === 0 && (
              <span style={{ borderTop: "1px solid", padding: "4px 6px 0", fontSize: 14 }}>
                Authorized Officer’s Signature
              </span>
            )}
            {sig.officerName && <p className="tc-sign-name">{sig.officerName}</p>}
            {sig.rank && <p className="tc-sign-rank">{sig.rank}</p>}
          </div>
        ))}
      </div>
      <style>{`
        @page { size: A4 landscape; margin: 8mm; }
        @media print {
          body *:not(:has(.training-cert-area), .training-cert-area, .training-cert-area *) { display: none !important; }
          body *:has(.training-cert-area) { display: contents !important; }
          .training-cert-area, .training-cert-area * { visibility: visible !important; }
          .training-cert-area { width: 100%; max-width: none; zoom: .78; break-inside: avoid; }
          .print-all-area .training-cert-area { break-after: page; }
          .print-all-area > :last-child .training-cert-area { break-after: auto; }
        }
      `}</style>
    </>
  );
}
