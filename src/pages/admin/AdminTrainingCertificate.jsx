import { CertificateDetails, NumberMissingButton } from "./CertificateDetails.jsx";
import { formatExcelDate } from "../../utils/certificateDate.js";
import { useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";
import {
  createTrainingCertificate,
  bulkCreateTrainingCertificates,
  getAllTrainingCertificates,
  deleteTrainingCertificate,
} from "../../utils/api.js";

const initialForm = {
  certificateId: "",
  duration: "",
  traineeName: "",
  unit: "",
  mode: "",
  trainingCourse: "",
  grade: "",
  batch: "",
  fromDate: "",
  toDate: "",
  place: "RPSF/TC/GKP",
  dateOfIssue: new Date().toISOString().split("T")[0],
  watermark: "",
  signatures: [
    { image: "", officerName: "", rank: "" },
    { image: "", officerName: "", rank: "" },
    { image: "", officerName: "", rank: "" },
  ],
};

export default function AdminTrainingCertificate() {
  const [form, setForm] = useState(initialForm);
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [previewCert, setPreviewCert] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // 👇 Print All Mode State
  const [printAllMode, setPrintAllMode] = useState(false);

  // Filters
  const [searchText, setSearchText] = useState("");
  const [filterUnit, setFilterUnit] = useState("");
  const [filterCourse, setFilterCourse] = useState("");
  const [filterBatch, setFilterBatch] = useState("");
  const [filterGrade, setFilterGrade] = useState("");
  const [filterMode, setFilterMode] = useState("");
  const [filterFromDate, setFilterFromDate] = useState("");
  const [filterToDate, setFilterToDate] = useState("");

  // Bulk upload states
  const [showBulk, setShowBulk] = useState(false);
  const [bulkRows, setBulkRows] = useState([]);
  const [bulkFile, setBulkFile] = useState("");
  const [bulkSaving, setBulkSaving] = useState(false);
  const [bulkWatermark, setBulkWatermark] = useState("");
  const [bulkSignatures, setBulkSignatures] = useState([
    { image: "", officerName: "", rank: "" },
    { image: "", officerName: "", rank: "" },
    { image: "", officerName: "", rank: "" },
  ]);
  const fileInputRef = useRef(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getAllTrainingCertificates();
      setCerts(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSignatureChange = (index, field, value) => {
    const updated = [...form.signatures];
    updated[index] = { ...updated[index], [field]: value };
    setForm({ ...form, signatures: updated });
  };

  const handleImageUpload = (e, type, index) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Only image files allowed");
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      setMessage("Max 1MB image allowed");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "watermark") {
        setForm((prev) => ({ ...prev, watermark: reader.result }));
      } else {
        handleSignatureChange(index, "image", reader.result);
      }
      setMessage("");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const resetForm = () => {
    setForm(initialForm);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.traineeName.trim() || !form.trainingCourse.trim()) {
      setMessage("Trainee name and course are required");
      return;
    }

    try {
      setSaving(true);
      setMessage("");
      const result = await createTrainingCertificate(form);
      resetForm();
      setMessage(`Created training certificate ${result.data.certificateId}`);
      setShowForm(false);
      load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (deleting) return;
    if (!window.confirm("Delete this certificate?")) return;
    try {
      await deleteTrainingCertificate(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleBulkDelete = async (records, scope) => {
    if (deleting || records.length === 0) return;

    const message =
      scope === "all"
        ? `Permanently delete all ${records.length} training certificates, including any hidden by the current filters? This cannot be undone.`
        : `Permanently delete the ${records.length} training certificates currently matching your filters? This cannot be undone.`;
    if (!window.confirm(message)) return;

    setDeleting(true);
    setMessage("");
    const deletedIds = new Set();
    const failures = [];

    for (const cert of records) {
      try {
        await deleteTrainingCertificate(cert._id);
        deletedIds.add(cert._id);
      } catch (err) {
        failures.push(err.message || "Unknown error");
      }
    }

    if (deletedIds.size > 0) {
      setCerts((current) => current.filter((cert) => !deletedIds.has(cert._id)));
    }
    setMessage(
      failures.length
        ? `Deleted ${deletedIds.size} training certificates. Failed to delete ${failures.length}: ${failures[0]}`
        : `Deleted ${deletedIds.size} training certificates successfully.`,
    );
    setDeleting(false);
  };

  const formatDate = (d) => {
    if (!d) return "-";
    return new Date(d).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ============ FILTERS ============
  const filteredCerts = certs.filter((c) => {
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      const fields = [
        c.traineeName,
        c.certificateId,
        c.unit,
        c.trainingCourse,
        c.batch,
        c.mode,
      ]
        .filter(Boolean)
        .map((v) => String(v).toLowerCase());
      if (!fields.some((f) => f.includes(q))) return false;
    }

    if (filterUnit && (c.unit || "") !== filterUnit) return false;
    if (filterCourse && (c.trainingCourse || "") !== filterCourse) return false;
    if (filterBatch && (c.batch || "") !== filterBatch) return false;
    if (filterGrade && (c.grade || "") !== filterGrade) return false;
    if (filterMode && (c.mode || "") !== filterMode) return false;

    const issueDate = c.dateOfIssue ? String(c.dateOfIssue).slice(0, 10) : "";
    if (filterFromDate && (!issueDate || issueDate < filterFromDate))
      return false;
    if (filterToDate && (!issueDate || issueDate > filterToDate)) return false;

    return true;
  });

  const uniqueUnits = [
    ...new Set(certs.map((c) => c.unit).filter(Boolean)),
  ].sort();
  const uniqueCourses = [
    ...new Set(certs.map((c) => c.trainingCourse).filter(Boolean)),
  ].sort();
  const uniqueBatches = [
    ...new Set(certs.map((c) => c.batch).filter(Boolean)),
  ].sort();
  const uniqueGrades = [
    ...new Set(certs.map((c) => c.grade).filter(Boolean)),
  ].sort();
  const uniqueModes = [
    ...new Set(certs.map((c) => c.mode).filter(Boolean)),
  ].sort();

  const hasActiveFilters =
    searchText ||
    filterUnit ||
    filterCourse ||
    filterBatch ||
    filterGrade ||
    filterMode ||
    filterFromDate ||
    filterToDate;

  const clearFilters = () => {
    setSearchText("");
    setFilterUnit("");
    setFilterCourse("");
    setFilterBatch("");
    setFilterGrade("");
    setFilterMode("");
    setFilterFromDate("");
    setFilterToDate("");
  };

  // 👇 PRINT ALL FUNCTION
  const handlePrintAll = () => {
    if (filteredCerts.length === 0) {
      setMessage("No certificates to print");
      return;
    }
    setPrintAllMode(true);
    setTimeout(() => {
      window.print();
      setPrintAllMode(false);
    }, 500);
  };

  // ==================== BULK UPLOAD ====================
  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setBulkFile(file.name);
    setMessage("");

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = evt.target.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(sheet, { defval: "" });

        if (json.length === 0) {
          setMessage("Excel file is empty");
          return;
        }

        const mapped = json.map((row, index) => {
          const get = (keys, date = false) => {
            for (const k of keys) {
              const found = Object.keys(row).find(
                (rk) => rk.toLowerCase().replace(/[^a-z0-9]/g, "") === k,
              );
              if (found) return date ? formatExcelDate(row[found]) : String(row[found] ?? "").trim();
            }
            return "";
          };
          return {
            _rowNumber: index + 2,
            traineeName: get(["traineename", "name"]),
            unit: get(["unit"]),
            mode: get(["mode", "coursemode"]),
            trainingCourse: get(["trainingcourse", "course"]),
            grade: get(["grade"]),
            batch: get(["batch", "batchname"]),
            fromDate: get(["fromdate", "from"], true),
            toDate: get(["todate", "to"], true),
            place: get(["place"]) || "RPSF/TC/GKP",
            dateOfIssue:
              get(["dateofissue", "issue", "dateofissued"], true) ||
              new Date().toISOString().split("T")[0],
            certificateId: get(["certificateid", "certificatenumber", "certificateno", "certid", "id"]),
            duration: get(["duration", "courseduration"]),
          };
        });

        setBulkRows(mapped);
        setMessage(
          `${mapped.length} rows detected. Verify below and click Generate.`,
        );
      } catch (err) {
        setMessage("Failed to read Excel: " + err.message);
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleBulkImageUpload = (e, type, index) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Only image files allowed");
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      setMessage("Max 1MB image allowed");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "watermark") {
        setBulkWatermark(reader.result);
      } else {
        const updated = [...bulkSignatures];
        updated[index] = { ...updated[index], image: reader.result };
        setBulkSignatures(updated);
      }
      setMessage("");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleBulkSignatureChange = (index, field, value) => {
    const updated = [...bulkSignatures];
    updated[index] = { ...updated[index], [field]: value };
    setBulkSignatures(updated);
  };

  const handleBulkGenerate = async () => {
    if (bulkRows.length === 0) {
      setMessage("Please upload an Excel file first");
      return;
    }

    const cleanSignatures = bulkSignatures.filter(
      (s) => s.image || s.officerName || s.rank,
    );

    try {
      setBulkSaving(true);
      setMessage("");
      const result = await bulkCreateTrainingCertificates({
        certificates: bulkRows,
        watermark: bulkWatermark,
        signatures: cleanSignatures,
      });
      setMessage(
        `${result.created} certificates generated successfully${
          result.failed?.length ? `, ${result.failed.length} failed` : ""
        }`,
      );
      if (result.failed?.length) {
        setBulkRows(result.failed.map(({ row, error }) => ({
          ...bulkRows[row - 1], _error: error,
        })));
        load();
        return;
      }
      setBulkRows([]);
      setBulkFile("");
      setBulkWatermark("");
      setBulkSignatures([
        { image: "", officerName: "", rank: "" },
        { image: "", officerName: "", rank: "" },
        { image: "", officerName: "", rank: "" },
      ]);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setShowBulk(false);
      load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBulkSaving(false);
    }
  };

  const resetBulk = () => {
    setShowBulk(false);
    setBulkRows([]);
    setBulkFile("");
    setBulkWatermark("");
    setBulkSignatures([
      { image: "", officerName: "", rank: "" },
      { image: "", officerName: "", rank: "" },
      { image: "", officerName: "", rank: "" },
    ]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setMessage("");
  };

  const downloadSampleExcel = () => {
    const sample = [
      {
        traineeName: "CT-Jitender Singh",
        unit: "9BN/RPSF",
        mode: "On Campus",
        trainingCourse: "CTI Course (IT & WT)",
        grade: "AX",
        batch: "9th Batch",
        fromDate: "2016-08-01",
        toDate: "2016-10-07",
        place: "RPSF/TC/GKP",
        dateOfIssue: "2026-05-20",
        duration: "",
        certificateId: "RPSF2016001",
      },
      {
        traineeName: "CT-Ramesh Kumar",
        unit: "2BN/RPSF",
        mode: "Online",
        trainingCourse: "Basic Training",
        grade: "A",
        batch: "10th Batch",
        fromDate: "2017-01-10",
        toDate: "2017-04-15",
        place: "RPSF/TC/GKP",
        dateOfIssue: "2026-05-20",
        duration: "",
        certificateId: "RPSF2017002",
      },
    ];
    const ws = XLSX.utils.json_to_sheet(sample);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Certificates");
    XLSX.writeFile(wb, "training-certificates-sample.xlsx");
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    background: "#FFFFFF",
    border: "1px solid var(--line)",
    borderRadius: "6px",
    color: "var(--ink)",
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box",
  };
  const labelStyle = {
    color: "var(--navy)",
    fontSize: "12px",
    letterSpacing: "0.5px",
    marginBottom: "6px",
    display: "block",
    fontWeight: 600,
  };
  const grid3 = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
  };

  return (
    <section className="education-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Certificates</p>
          <h2>Training Certificate</h2>
          <p>Issue training completion certificates for officers.</p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="table-action"
            onClick={() => {
              setShowBulk((prev) => !prev);
              setShowForm(false);
              setMessage("");
            }}
            style={{ padding: "10px 20px" }}
          >
            {showBulk ? "Close Bulk" : "Bulk Upload (Excel)"}
          </button>
          <button
            type="button"
            className="primary"
            onClick={() => {
              if (showForm) {
                resetForm();
                setShowForm(false);
              } else {
                setShowForm(true);
                setShowBulk(false);
              }
            }}
            style={{ padding: "10px 24px" }}
          >
            {showForm ? "Close Form" : "New Certificate"}
          </button>
        </div>
      </div>

      {message && (
        <p
          style={{
            padding: "12px",
            background:
              message.toLowerCase().includes("success") ||
              message.toLowerCase().includes("generated")
                ? "#f0f8f1"
                : "#FEF2F2",
            border: `1px solid ${
              message.toLowerCase().includes("success") ||
              message.toLowerCase().includes("generated")
                ? "#a7ddb2"
                : "#FECACA"
            }`,
            color:
              message.toLowerCase().includes("success") ||
              message.toLowerCase().includes("generated")
                ? "#15803D"
                : "#B91C1C",
            borderRadius: "8px",
            marginBottom: "16px",
          }}
        >
          {message}
        </p>
      )}

      {/* ==================== BULK UPLOAD ==================== */}
      {showBulk && (
        <div
          className="education-panel"
          style={{ padding: "20px", marginBottom: "24px" }}
        >
          <h3 style={{ color: "var(--navy)", marginTop: 0 }}>
            Bulk Upload from Excel
          </h3>

          <div
            style={{
              padding: "16px",
              background: "#F8F7F4",
              border: "1px solid var(--line)",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >
            <p
              style={{
                margin: "0 0 12px",
                color: "var(--ink)",
                fontSize: "13px",
              }}
            >
              Excel columns:{" "}
              <strong>
                traineeName, unit, mode, trainingCourse, grade, batch, fromDate,
                toDate, duration, place, dateOfIssue, certificateId
              </strong>
              {" "}Leave certificateId blank for automatic numbering.
            </p>
            <p
              style={{
                margin: "0 0 12px",
                color: "var(--muted)",
                fontSize: "12px",
                fontStyle: "italic",
              }}
            >
              Note: <strong>grade</strong> and <strong>mode</strong> columns are
              optional. Leave blank if not applicable.
            </p>
            <button
              type="button"
              onClick={downloadSampleExcel}
              style={{
                padding: "8px 16px",
                background: "#FFF7ED",
                color: "#C2410C",
                border: "1px solid #FDBA74",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Download Sample Excel
            </button>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Upload Excel File (.xlsx, .xls, .csv)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleExcelUpload}
              style={{
                padding: "10px",
                background: "#FFFFFF",
                border: "1px solid var(--line)",
                borderRadius: "8px",
                width: "100%",
                fontSize: "13px",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            />
            {bulkFile && (
              <p
                style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: "#15803D",
                  fontWeight: 600,
                }}
              >
                {bulkFile} — {bulkRows.length} rows parsed
              </p>
            )}
          </div>

          {/* Common Watermark + Signatures */}
          <div
            style={{
              padding: "16px",
              background: "#F8F7F4",
              border: "1px solid var(--line)",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >
            <h4
              style={{
                color: "var(--navy)",
                margin: "0 0 12px",
                fontSize: "14px",
              }}
            >
              Common Logo / Watermark &amp; Signatures (applies to all)
            </h4>

            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Logo / Emblem (optional)</label>
              {bulkWatermark ? (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src={bulkWatermark}
                    alt=""
                    style={{
                      height: "60px",
                      border: "1px solid var(--line)",
                      padding: "4px",
                      background: "white",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setBulkWatermark("")}
                    style={{
                      padding: "6px 14px",
                      background: "#FEF2F2",
                      color: "#B91C1C",
                      border: "1px solid #FECACA",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleBulkImageUpload(e, "watermark", 0)}
                  style={{ fontSize: "13px" }}
                />
              )}
            </div>

            <div style={grid3}>
              {bulkSignatures.map((sig, i) => {
                const labels = ["Bottom Left", "Bottom Middle", "Bottom Right"];
                return (
                  <div
                    key={i}
                    style={{
                      padding: "12px",
                      background: "white",
                      border: "1px solid var(--line)",
                      borderRadius: "8px",
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 10px",
                        color: "var(--navy)",
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                      }}
                    >
                      {labels[i]}
                    </p>

                    {sig.image ? (
                      <div style={{ marginBottom: "10px" }}>
                        <img
                          src={sig.image}
                          alt=""
                          style={{
                            height: "40px",
                            display: "block",
                            marginBottom: "6px",
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...bulkSignatures];
                            updated[i] = { ...updated[i], image: "" };
                            setBulkSignatures(updated);
                          }}
                          style={{
                            padding: "4px 10px",
                            background: "#FEF2F2",
                            color: "#B91C1C",
                            border: "1px solid #FECACA",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "11px",
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleBulkImageUpload(e, "signature", i)
                        }
                        style={{
                          fontSize: "12px",
                          marginBottom: "10px",
                          width: "100%",
                        }}
                      />
                    )}

                    <input
                      value={sig.officerName}
                      onChange={(e) =>
                        handleBulkSignatureChange(
                          i,
                          "officerName",
                          e.target.value,
                        )
                      }
                      placeholder="Officer Name / Designation"
                      style={{ ...inputStyle, marginBottom: "8px" }}
                    />
                    <input
                      value={sig.rank}
                      onChange={(e) =>
                        handleBulkSignatureChange(i, "rank", e.target.value)
                      }
                      placeholder="Rank / Unit"
                      style={inputStyle}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preview Table */}
          {bulkRows.length > 0 && (
            <div style={{ marginBottom: "20px" }}>
              <h4
                style={{
                  color: "var(--navy)",
                  margin: "0 0 12px",
                  fontSize: "14px",
                }}
              >
                Preview ({bulkRows.length} certificates will be generated)
              </h4>
              <div
                style={{
                  maxHeight: "300px",
                  overflowY: "auto",
                  border: "1px solid var(--line)",
                  borderRadius: "8px",
                  background: "white",
                }}
              >
                <table className="education-table" style={{ fontSize: "12px" }}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Certificate No.</th>
                      <th>Trainee</th>
                      <th>Unit</th>
                      <th>Mode</th>
                      <th>Course</th>
                      <th>Grade</th>
                      <th>Batch</th>
                      <th>Duration</th>
                      <th>Error</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkRows.map((row, i) => (
                      <tr key={i}>
                        <td>{row._rowNumber}</td>
                        <td>{row.certificateId || "Auto"}</td>
                        <td>{row.traineeName || "-"}</td>
                        <td>{row.unit || "-"}</td>
                        <td>{row.mode || "-"}</td>
                        <td>{row.trainingCourse || "-"}</td>
                        <td>{row.grade || "-"}</td>
                        <td>{row.batch || "-"}</td>
                        <td>{row.duration || (row.fromDate && row.toDate ? `${row.fromDate} – ${row.toDate}` : "-")}</td>
                        <td>{row._error || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              className="primary"
              onClick={handleBulkGenerate}
              disabled={bulkSaving || bulkRows.length === 0}
              style={{ padding: "10px 30px" }}
            >
              {bulkSaving
                ? "Generating..."
                : `Generate ${bulkRows.length} Certificates`}
            </button>
            <button type="button" className="table-action" onClick={resetBulk}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ==================== SINGLE FORM ==================== */}
      {showForm && (
        <div
          className="education-panel"
          style={{ padding: "20px", marginBottom: "24px" }}
        >
          <form onSubmit={handleSubmit}>
            <h3 style={{ color: "var(--navy)", marginTop: 0 }}>
              Certificate Details
            </h3>

            <div style={grid3}>
              <div>
                <label style={labelStyle}>Trainee Name *</label>
                <input
                  name="traineeName"
                  value={form.traineeName}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="CT-Jitender Singh"
                  required
                />
              </div>
              <div>
                <label style={labelStyle}>Unit</label>
                <input
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="9BN/RPSF"
                />
              </div>
              <div>
                <label style={labelStyle}>Mode (optional)</label>
                <select
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="">-- Select Mode --</option>
                  <option value="On Campus">On Campus</option>
                  <option value="Online">Online</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Training Course *</label>
                <input
                  name="trainingCourse"
                  value={form.trainingCourse}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="CTI Course (IT & WT)"
                  required
                />
              </div>
              <div>
                <label style={labelStyle}>Grade (optional)</label>
                <input
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="AX (leave blank if not applicable)"
                />
              </div>
              <div>
                <label style={labelStyle}>Batch</label>
                <input
                  name="batch"
                  value={form.batch}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="9th Batch"
                />
              </div>
              <div>
                <label style={labelStyle}>From Date</label>
                <input
                  type="date"
                  name="fromDate"
                  value={form.fromDate}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>To Date</label>
                <input
                  type="date"
                  name="toDate"
                  value={form.toDate}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Place</label>
                <input
                  name="place"
                  value={form.place}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Date of Issue</label>
                <input
                  type="date"
                  name="dateOfIssue"
                  value={form.dateOfIssue}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Duration</label>
                <input
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="Calculated from dates if blank"
                />
              </div>
              <div>
                <label style={labelStyle}>Certificate number</label>
                <input
                  name="certificateId"
                  value={form.certificateId}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="Leave blank to auto-number"
                />
              </div>
            </div>

            {/* Logo / Emblem */}
            <div
              style={{
                marginTop: "24px",
                padding: "16px",
                background: "#F8F7F4",
                border: "1px solid var(--line)",
                borderRadius: "10px",
              }}
            >
              <h4
                style={{
                  color: "var(--navy)",
                  margin: "0 0 12px",
                  fontSize: "14px",
                }}
              >
                Logo / Emblem (optional, shows at top center)
              </h4>
              {form.watermark ? (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <img
                    src={form.watermark}
                    alt="Logo"
                    style={{
                      height: "80px",
                      border: "1px solid var(--line)",
                      padding: "4px",
                      background: "white",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, watermark: "" })}
                    style={{
                      padding: "6px 14px",
                      background: "#FEF2F2",
                      color: "#B91C1C",
                      border: "1px solid #FECACA",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, "watermark", 0)}
                  style={{ fontSize: "13px" }}
                />
              )}
            </div>

            {/* 3 Signatures */}
            <div
              style={{
                marginTop: "16px",
                padding: "16px",
                background: "#F8F7F4",
                border: "1px solid var(--line)",
                borderRadius: "10px",
              }}
            >
              <h4
                style={{
                  color: "var(--navy)",
                  margin: "0 0 12px",
                  fontSize: "14px",
                }}
              >
                Signatures (3)
              </h4>
              <div style={grid3}>
                {form.signatures.map((sig, i) => {
                  const labels = [
                    "Bottom Left",
                    "Bottom Middle",
                    "Bottom Right",
                  ];
                  return (
                    <div
                      key={i}
                      style={{
                        padding: "12px",
                        background: "white",
                        border: "1px solid var(--line)",
                        borderRadius: "8px",
                      }}
                    >
                      <p
                        style={{
                          margin: "0 0 10px",
                          color: "var(--navy)",
                          fontSize: "12px",
                          fontWeight: 700,
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                        }}
                      >
                        {labels[i]}
                      </p>

                      {sig.image ? (
                        <div style={{ marginBottom: "10px" }}>
                          <img
                            src={sig.image}
                            alt="Signature"
                            style={{
                              height: "50px",
                              display: "block",
                              marginBottom: "6px",
                            }}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleSignatureChange(i, "image", "")
                            }
                            style={{
                              padding: "4px 10px",
                              background: "#FEF2F2",
                              color: "#B91C1C",
                              border: "1px solid #FECACA",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontSize: "11px",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, "signature", i)}
                          style={{
                            fontSize: "12px",
                            marginBottom: "10px",
                            width: "100%",
                          }}
                        />
                      )}

                      <input
                        value={sig.officerName}
                        onChange={(e) =>
                          handleSignatureChange(
                            i,
                            "officerName",
                            e.target.value,
                          )
                        }
                        placeholder="Officer Name / Designation"
                        style={{ ...inputStyle, marginBottom: "8px" }}
                      />
                      <input
                        value={sig.rank}
                        onChange={(e) =>
                          handleSignatureChange(i, "rank", e.target.value)
                        }
                        placeholder="Rank / Unit (e.g. RPSF/TC/GKP)"
                        style={inputStyle}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button
                type="submit"
                className="primary"
                disabled={saving}
                style={{ padding: "10px 30px" }}
              >
                {saving ? "Saving..." : "Save Certificate"}
              </button>
              <button
                type="button"
                className="table-action"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="education-panel">
        <div className="panel-heading">
          <h3>
            All Training Certificates ({filteredCerts.length}
            {filteredCerts.length !== certs.length && ` of ${certs.length}`})
          </h3>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <NumberMissingButton certs={certs} load={load} setMessage={setMessage} training />
            <button
              type="button"
              className="primary"
              onClick={handlePrintAll}
              style={{
                padding: "8px 16px",
                fontSize: "13px",
                background: "var(--navy)",
                color: "white",
              }}
            >
              Print All ({filteredCerts.length})
            </button>
            <button
              type="button"
              className="table-action danger"
              onClick={() => handleBulkDelete(filteredCerts, "filtered")}
              disabled={deleting || loading || !hasActiveFilters || filteredCerts.length === 0}
              style={{ padding: "8px 16px" }}
            >
              {deleting ? "Deleting..." : `Delete Filtered (${filteredCerts.length})`}
            </button>
            <button
              type="button"
              className="table-action danger"
              onClick={() => handleBulkDelete(certs, "all")}
              disabled={deleting || loading || certs.length === 0}
              style={{ padding: "8px 16px" }}
            >
              {deleting ? "Deleting..." : `Delete All (${certs.length})`}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            alignItems: "end",
            padding: "16px 20px",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div>
            <label style={labelStyle}>
              Search (Trainee, ID, Unit, Course, Batch, Mode)
            </label>
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Type any keyword..."
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Unit</label>
            <select
              value={filterUnit}
              onChange={(e) => setFilterUnit(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Units</option>
              {uniqueUnits.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Course</label>
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Courses</option>
              {uniqueCourses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Mode</label>
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Modes</option>
              {uniqueModes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Batch</label>
            <select
              value={filterBatch}
              onChange={(e) => setFilterBatch(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Batches</option>
              {uniqueBatches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Grade</label>
            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              style={inputStyle}
            >
              <option value="">All Grades</option>
              {uniqueGrades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Issued From</label>
            <input
              type="date"
              value={filterFromDate}
              onChange={(e) => setFilterFromDate(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Issued To</label>
            <input
              type="date"
              value={filterToDate}
              onChange={(e) => setFilterToDate(e.target.value)}
              style={inputStyle}
            />
          </div>
          <button
            type="button"
            className="table-action"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            style={{
              padding: "10px 16px",
              cursor: hasActiveFilters ? "pointer" : "not-allowed",
              opacity: hasActiveFilters ? 1 : 0.5,
            }}
          >
            Clear Filters
          </button>
        </div>

        <div className="education-table-wrap">
          {loading ? (
            <p style={{ padding: "20px", color: "var(--gold)" }}>Loading...</p>
          ) : certs.length === 0 ? (
            <p style={{ padding: "20px", color: "var(--muted)" }}>
              No training certificates yet.
            </p>
          ) : filteredCerts.length === 0 ? (
            <p style={{ padding: "20px", color: "var(--muted)" }}>
              No certificates match your filters.
            </p>
          ) : (
            <table className="education-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Certificate No.</th>
                  <th>Trainee</th>
                  <th>Unit</th>
                  <th>Mode</th>
                  <th>Course</th>
                  <th>Grade</th>
                  <th>Batch</th>
                  <th>Issued On</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCerts.map((c, i) => (
                  <tr key={c._id}>
                    <td>{i + 1}</td>
                    <td>{c.certificateId || "Unassigned"}</td>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      {c.traineeName}
                    </td>
                    <td>{c.unit || "-"}</td>
                    <td>{c.mode || "-"}</td>
                    <td>{c.trainingCourse}</td>
                    <td>{c.grade || "-"}</td>
                    <td>{c.batch || "-"}</td>
                    <td>{formatDate(c.dateOfIssue)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <button
                        type="button"
                        className="table-action"
                        onClick={() => setPreviewCert(c)}
                      >
                        Preview
                      </button>{" "}
                      <button
                        type="button"
                        className="table-action danger"
                        onClick={() => handleDelete(c._id)}
                        disabled={deleting}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {previewCert && (
        <TrainingCertificatePreview
          cert={previewCert}
          onClose={() => setPreviewCert(null)}
        />
      )}

      {/* 👇 Print All Hidden Area */}
      {printAllMode && (
        <div
          className="print-all-area"
          style={{
            display: "block",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 9999,
            background: "white",
          }}
        >
          {filteredCerts.map((cert) => (
            <div
              key={cert._id}
              style={{ pageBreakAfter: "always", marginBottom: "20px" }}
            >
              <TrainingCertificatePreview cert={cert} isPrintMode={true} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// =========================================================
//           TRAINING CERTIFICATE PREVIEW
// =========================================================

function TrainingCertificatePreview({ cert, onClose, isPrintMode = false }) {
  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d)
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
      .replace(/\//g, ".");
  };

  const formatIssueDate = (d) => {
    if (!d) return "";
    const date = new Date(d);
    if (Number.isNaN(date.getTime())) return d;
    const day = date.getDate();
    const month = date.toLocaleDateString("en-GB", { month: "short" });
    return `${day} ${month}-${date.getFullYear()}`;
  };

  const renderBatch = (text) => {
    const m = String(text).match(/^(.*?)(\d+)(st|nd|rd|th)(.*)$/i);
    if (!m) return text;
    return (
      <>
        {m[1]}
        {m[2]}
        <sup>{m[3]}</sup>
        {m[4]}
      </>
    );
  };

  const hasDates = cert.fromDate && cert.toDate;

  return (
    <div
      style={{
        position: isPrintMode ? "relative" : "fixed",
        inset: isPrintMode ? "auto" : 0,
        background: isPrintMode ? "transparent" : "rgba(0,0,0,0.9)",
        zIndex: isPrintMode ? "auto" : 1000,
        overflowY: isPrintMode ? "visible" : "auto",
        padding: isPrintMode ? "0" : "40px 20px",
        pageBreakAfter: isPrintMode ? "always" : "auto",
      }}
      onClick={isPrintMode ? undefined : onClose}
    >
      {!isPrintMode && (
        <div
          style={{ textAlign: "center", marginBottom: "20px" }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              padding: "10px 24px",
              background: "#C2410C",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 700,
              marginRight: "12px",
            }}
          >
            Print / Save as PDF
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "10px 24px",
              background: "transparent",
              color: "white",
              border: "1px solid white",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Close
          </button>
        </div>
      )}

      <div onClick={(e) => e.stopPropagation()}>
        <div className="training-cert-area">
          <div className="training-cert-inner">
            {/* Border frame + ornaments */}
            <div className="tc-frame" />
            <div className="tc-diamond tc-diamond-top" />
            <div className="tc-diamond tc-diamond-bottom" />
            <div className="tc-diamond tc-diamond-left" />
            <div className="tc-diamond tc-diamond-right" />
            <div className="tc-corner tc-corner-tl" />
            <div className="tc-corner tc-corner-tr" />
            <div className="tc-corner tc-corner-bl" />
            <div className="tc-corner tc-corner-br" />

            <div className="tc-watermark">
              {cert.watermark && (
                <img src={cert.watermark} alt="" className="tc-watermark-img" />
              )}
              <div className="tc-watermark-text">RPSF</div>
              <div className="tc-watermark-text tc-watermark-sub">
                TRAINING CENTRE
              </div>
            </div>

            <div className="tc-content">
              <svg
                className="tc-heading"
                viewBox="72 36 856 326"
                preserveAspectRatio="xMidYMid meet"
                role="img"
              >
                <defs>
                  {/* Hindi: outer arch, centre x=500, rx 427, ry 156 */}
                  <path id="ccArcHindi" d="M 73 330 A 427 156 0 0 1 927 330" />
                  {/* English: inner arch, same baseline, rx 385, ry 122 */}
                  <path
                    id="ccArcEnglish"
                    d="M 115 330 A 385 122 0 0 1 885 330"
                  />
                  <linearGradient id="ccTitle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e8283c" />
                    <stop offset="50%" stopColor="#c8102e" />
                    <stop offset="100%" stopColor="#9e0b22" />
                  </linearGradient>
                  <linearGradient
                    id="ccEn"
                    gradientUnits="userSpaceOnUse"
                    x1="115"
                    y1="0"
                    x2="885"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#a02fc0" />
                    <stop offset="40%" stopColor="#5b3bd6" />
                    <stop offset="75%" stopColor="#3a32b8" />
                    <stop offset="100%" stopColor="#2c2a8f" />
                  </linearGradient>
                </defs>

                {cert.watermark && (
                  <image
                    href={cert.watermark}
                    x="468"
                    y="46"
                    width="64"
                    height="64"
                    preserveAspectRatio="xMidYMid meet"
                    style={{
                      filter: "drop-shadow(0 2px 4px rgba(31, 58, 110, 0.35))",
                    }}
                  />
                )}

                <text className="tc-arc-hi" style={{ fontSize: "44px" }}>
                  <textPath
                    href="#ccArcHindi"
                    startOffset="13"
                    textLength="940"
                    lengthAdjust="spacing"
                  >
                    रेलवे सुरक्षा विशेष बल, प्रशिक्षण केन्द्र, रजही कैम्प,
                    गोरखपुर
                  </textPath>
                </text>
                <text className="tc-arc-en" style={{ fontSize: "23px" }}>
                  <textPath
                    href="#ccArcEnglish"
                    startOffset="11"
                    textLength="828"
                    lengthAdjust="spacing"
                  >
                    Railway Protection Special Force, Training Centre, Rajahi
                    Camp, Gorakhpur
                  </textPath>
                </text>
                <text
                  x="500"
                  y="340"
                  textAnchor="middle"
                  className="tc-main-title"
                >
                  CERTIFICATE
                </text>
              </svg>

              <div className="tc-divider" />

              <p className="tc-body">
                This is to certify that{" "}
                <span className="tc-hl">{cert.traineeName}</span>
                {cert.unit ? (
                  <>
                    {" "}
                    of <span className="tc-hl2">{cert.unit}</span>
                  </>
                ) : null}{" "}
                has successfully undergone the &ldquo;
                <span className="tc-hl">{cert.trainingCourse}</span>
                &rdquo;
                {cert.mode ? (
                  <>
                    {" "}
                    in <span className="tc-hl2">{cert.mode}</span> mode
                  </>
                ) : null}
                {cert.grade ? (
                  <>
                    {" "}
                    with grading &lsquo;
                    <span className="tc-hl2">{cert.grade}</span>&rsquo;
                  </>
                ) : null}
                {cert.batch ? (
                  <>
                    {" "}
                    in <span className="tc-hl2">{renderBatch(cert.batch)}</span>
                  </>
                ) : null}
                {hasDates ? (
                  <>
                    {" "}
                    conducted from{" "}
                    <span className="tc-hl2">
                      {formatDate(cert.fromDate)}
                    </span>{" "}
                    to <span className="tc-hl2">{formatDate(cert.toDate)}</span>
                  </>
                ) : null}
                {cert.place ? (
                  <>
                    {" "}
                    at <span className="tc-hl2">{cert.place}</span>
                  </>
                ) : null}
                .
              </p>

              <CertificateDetails cert={cert} formatIssueDate={formatIssueDate} training />

              {cert.certificateId && (
                <div className="tc-qr tc-qr-training">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(cert.certificateId)}`}
                    alt="QR"
                    width="70"
                    height="70"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 👇 CSS for Print */}
      <style>{`
        .training-cert-area { background: white; max-width: 1000px; margin: 0 auto; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .training-cert-inner { position: relative; min-height: 700px; padding: 46px 72px 44px; box-sizing: border-box; font-family: 'Arial Narrow', 'Liberation Sans Narrow', Arial, Helvetica, sans-serif; color: #1a1a1a; background: radial-gradient(circle at 50% 0%, #ffffff 0%, #fffdf7 60%, #fff8ea 100%); }

        /* outer thin gold line */
        .training-cert-inner::before { content: ""; position: absolute; inset: 12px; border: 2px solid #e6b422; pointer-events: none; }
        /* inner thin gold line */
        .training-cert-inner::after { content: ""; position: absolute; inset: 42px; border: 1.5px solid #e6b422; pointer-events: none; }

        /* thick blue shimmer border */
        .tc-frame { position: absolute; inset: 24px; border: 11px solid; border-image: linear-gradient(135deg, #0b2a8a 0%, #3b6fe0 20%, #0b2a8a 40%, #2a58c8 60%, #0b2a8a 80%, #3b6fe0 100%) 1; pointer-events: none; }

        /* gold diamonds at the middle of each side */
        .tc-diamond { position: absolute; width: 14px; height: 14px; background: #f4b400; border: 2px solid #1a3fa8; box-sizing: border-box; }
        .tc-diamond-top { top: 20px; left: 50%; transform: translateX(-50%) rotate(45deg); }
        .tc-diamond-bottom { bottom: 20px; left: 50%; transform: translateX(-50%) rotate(45deg); }
        .tc-diamond-left { left: 20px; top: 50%; transform: translateY(-50%) rotate(45deg); }
        .tc-diamond-right { right: 20px; top: 50%; transform: translateY(-50%) rotate(45deg); }

        /* corner ornaments */
        .tc-corner { position: absolute; width: 100px; height: 100px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10 10 C12 36 30 52 54 54 C52 30 36 12 10 10 Z' fill='%231a3fa8' stroke='%23e6b422' stroke-width='1.6'/%3E%3Cpath d='M16 16 C20 32 30 42 44 46' fill='none' stroke='%236f95ee' stroke-width='1.2'/%3E%3Cpath d='M36 10 C58 4 84 8 92 26 C86 34 70 32 70 22' fill='none' stroke='%23e6b422' stroke-width='4' stroke-linecap='round'/%3E%3Cpath d='M10 36 C4 58 8 84 26 92 C34 86 32 70 22 70' fill='none' stroke='%23e6b422' stroke-width='4' stroke-linecap='round'/%3E%3Ccircle cx='20' cy='20' r='4.5' fill='%23e6b422'/%3E%3Ccircle cx='70' cy='22' r='3' fill='%231a3fa8'/%3E%3Ccircle cx='22' cy='70' r='3' fill='%231a3fa8'/%3E%3C/svg%3E") center / contain no-repeat; pointer-events: none; }
        .tc-corner-tl { top: 16px; left: 16px; }
        .tc-corner-tr { top: 16px; right: 16px; transform: scaleX(-1); }
        .tc-corner-bl { bottom: 16px; left: 16px; transform: scaleY(-1); }
        .tc-corner-br { bottom: 16px; right: 16px; transform: scale(-1, -1); }

        .tc-content { position: relative; z-index: 1; }
        .tc-watermark { position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; opacity: 0.12; z-index: 0; pointer-events: none; text-align: center; }
        .tc-watermark-img { width: 300px; height: 300px; object-fit: contain; margin-bottom: 6px; }
        .tc-watermark-text { font-family: 'Arial Black', Impact, Arial, sans-serif; font-weight: 900; font-size: 64px; letter-spacing: 8px; line-height: 1; color: #1c3bbf; }
        .tc-watermark-sub { font-size: 34px; letter-spacing: 6px; margin-top: 6px; color: #c62828; }

        .tc-heading { display: block; width: 100%; height: auto; margin: 0; overflow: visible; }
        .tc-arc-hi { font-family: 'Noto Sans Devanagari', 'Mangal', 'Nirmala UI', 'Kohinoor Devanagari', sans-serif; font-size: 36px; font-weight: 500; fill: #1c3bbf; stroke: #1c3bbf; stroke-width: 0.4px; }
        .tc-arc-en { font-family: Arial, Helvetica, sans-serif; font-size: 36px; font-weight: 600; fill: url(#ccEn); stroke: url(#ccEn); stroke-width: 0.4px; }
        .tc-main-title { font-family: 'Arial Black', Impact, 'Helvetica Neue', Arial, sans-serif; font-size: 57px; font-weight: 900; letter-spacing: 2px; fill: url(#ccTitle); stroke: #1c3bbf; stroke-width: 1.2px; paint-order: stroke fill; filter: drop-shadow(2px 2px 0 rgba(28, 59, 191, 0.45)); }
        .tc-divider { width: 60%; height: 2px; margin: 56px auto 0; border-radius: 3px; background: linear-gradient(90deg, transparent, #1c3bbf, #1c3bbf, transparent); }

        .tc-body { font-style: italic; font-size: 21px; line-height: 1.9; text-align: justify; color: #1a1a1a; margin: 20px 0 0; }
        .tc-body sup { font-size: 0.6em; line-height: 0; }
        .tc-hl  { color: #d11a2a; font-weight: 700; }
        .tc-hl2 { color: #1c3bbf; font-weight: 700; }
        .tc-footer { margin-top: 14px; text-align: left; font-style: italic; font-size: 17px; color: #1a1a1a; }
        .tc-footer p { margin: 2px 0; }

        .tc-signatures { display: flex; justify-content: space-around; align-items: flex-end; gap: 60px; margin-top: 34px; }
        .tc-signatures-training { padding-right: 120px; box-sizing: border-box; }
        .tc-sign-slot { flex: 1; max-width: 300px; min-height: 90px; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; text-align: center; }
        .tc-sign-img { height: 62px; max-width: 100%; object-fit: contain; margin-bottom: 2px; }
        .tc-sign-name, .tc-sign-rank { margin: 0; font-family: 'Arial Narrow', 'Liberation Sans Narrow', Arial, sans-serif; font-size: 17px; font-weight: 700; line-height: 1.3; color: #111; }
        .tc-qr { position: absolute; z-index: 2; }
        .tc-qr-training { bottom: 40px; right: 60px; width: 70px; height: 70px; background: white; padding: 4px; box-sizing: border-box; }
        .tc-qr img { display: block; width: 100%; height: 100%; }

      `}</style>
    </div>
  );
}