import { useEffect, useState } from "react";
import {
  createTrainingClass,
  getTrainingClasses,
  updateTrainingClass,
} from "../../utils/api.js";

export default function ManageClass() {
  const [classes, setClasses] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadClasses();
  }, []);

  async function loadClasses() {
    try {
      setClasses(await getTrainingClasses());
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setSaving(true);
    setMessage("");
    try {
      if (editingId) {
        await updateTrainingClass(editingId, { name: trimmedName });
        setMessage("✅ Class updated.");
      } else {
        await createTrainingClass(trimmedName);
        setMessage("✅ Class created.");
      }
      setName("");
      setEditingId(null);
      await loadClasses();
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (trainingClass) => {
    setName(trainingClass.name);
    setEditingId(trainingClass._id);
    setMessage("");
  };

  const handleToggleActive = async (trainingClass) => {
    try {
      const updated = await updateTrainingClass(trainingClass._id, {
        isActive: !trainingClass.isActive,
      });
      setClasses((current) =>
        current.map((item) => (item._id === updated._id ? updated : item)),
      );
      setMessage(
        `✅ Class ${updated.isActive ? "activated" : "deactivated"}.`,
      );
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    }
  };

  const cancelEdit = () => {
    setName("");
    setEditingId(null);
    setMessage("");
  };

  return (
    <section className="education-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Educational Management</p>
          <h2>{editingId ? "Edit Class" : "Manage Classes"}</h2>
          <p>Create classes and control their availability.</p>
        </div>
        <span className="record-count">
          {classes.length} {classes.length === 1 ? "class" : "classes"}
        </span>
      </div>

      <div className="education-panel education-form-panel">
        <form onSubmit={handleSubmit} className="education-form">
          <label htmlFor="class-name">Class Name</label>
          <input
            id="class-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Class A"
            required
          />
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button type="submit" className="primary" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Class"
                  : "Add Class"}
            </button>
            {editingId && (
              <button
                type="button"
                className="table-action"
                onClick={cancelEdit}
                disabled={saving}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && <p className="form-message">{message}</p>}
      </div>

      <div className="education-panel" style={{ marginTop: "24px" }}>
        <div className="panel-heading">
          <h3>All Classes</h3>
        </div>
        <div className="education-table-wrap">
          {loading ? (
            <p style={{ padding: "20px", color: "var(--gold)" }}>Loading...</p>
          ) : classes.length === 0 ? (
            <p style={{ padding: "20px", color: "var(--muted)" }}>
              No classes yet. Add the first class above.
            </p>
          ) : (
            <table className="education-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Class</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((trainingClass, index) => (
                  <tr key={trainingClass._id}>
                    <td>{index + 1}</td>
                    <td>{trainingClass.name}</td>
                    <td>{trainingClass.isActive ? "Active" : "Inactive"}</td>
                    <td>
                      <button
                        type="button"
                        className="table-action"
                        onClick={() => handleEdit(trainingClass)}
                      >
                        Edit
                      </button>{" "}
                      <button
                        type="button"
                        className="table-action"
                        onClick={() => handleToggleActive(trainingClass)}
                      >
                        {trainingClass.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
