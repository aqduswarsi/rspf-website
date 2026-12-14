import { useState, useEffect, useRef } from "react";
import {
  getUnverifiedUsers,
  acceptUser,
  deleteUser,
  getTrainingClasses,
  getAllCourses,
  updateUser,
} from "../../utils/api.js";
import CredentialReveal from "../../components/admin/CredentialReveal.jsx";

export default function UsersUnverified() {
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rankFilter, setRankFilter] = useState("");
  const [zoneFilter, setZoneFilter] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkSaving, setBulkSaving] = useState(false);
  const [bulkAction, setBulkAction] = useState("");
  const [bulkClassId, setBulkClassId] = useState("");
  const [acceptingUser, setAcceptingUser] = useState(null);
  const [acceptingClassId, setAcceptingClassId] = useState("");
  const [acceptSaving, setAcceptSaving] = useState(false);
  const [acceptError, setAcceptError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");
  const [credentials, setCredentials] = useState(null);
  const selectAllRef = useRef(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const [data, classData, courseData] = await Promise.all([
        getUnverifiedUsers(),
        getTrainingClasses(),
        getAllCourses(),
      ]);
      setUsers(data);
      setClasses(classData);
      setCourses(courseData);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = (user) => {
    setAcceptingUser(user);
    setAcceptingClassId(user.classId?._id || user.classId || "");
    setAcceptError("");
  };

  const handleEdit = (user) => {
    setEditingUser({
      _id: user._id,
      rank: user.rank || "",
      battalion: user.battalion || "",
      employeeNumber: user.employeeNumber || "",
      classId: user.classId?._id || user.classId || "",
      enrollmentNumber: user.enrollmentNumber || "",
      joiningDate: user.joiningDate
        ? new Date(user.joiningDate).toISOString().slice(0, 10)
        : "",
      enrollmentCourseId:
        user.enrollmentCourseId?._id || user.enrollmentCourseId || "",
      enrollmentBatch: user.enrollmentBatch || "",
    });
    setEditError("");
  };

  const saveEdit = async () => {
    setEditSaving(true);
    setEditError("");
    try {
      const { data } = await updateUser(editingUser._id, {
        rank: editingUser.rank,
        battalion: editingUser.battalion,
        employeeNumber: editingUser.employeeNumber,
        classId: editingUser.classId || null,
        joiningDate: editingUser.joiningDate || null,
        enrollmentCourseId: editingUser.enrollmentCourseId || null,
        enrollmentBatch: editingUser.enrollmentBatch,
      });
      setUsers((current) =>
        current.map((user) => (user._id === data._id ? data : user)),
      );
      setEditingUser(null);
    } catch (err) {
      setEditError(err.message || "Failed to update trainee.");
    } finally {
      setEditSaving(false);
    }
  };

  const confirmAccept = async () => {
    if (!acceptingClassId) {
      setAcceptError("Select a class before accepting this trainee.");
      return;
    }

    if (!window.confirm(`Accept ${acceptingUser.nameEnglish}?`)) return;
    setAcceptSaving(true);
    try {
      const result = await acceptUser(acceptingUser._id, acceptingClassId);
      setUsers((current) =>
        current.filter((user) => user._id !== acceptingUser._id),
      );
      setAcceptingUser(null);
      setCredentials({
        ...result.credentials,
        nameEnglish: acceptingUser.nameEnglish || "",
      });
    } catch (err) {
      setAcceptError(err.message || "Failed to accept trainee.");
    } finally {
      setAcceptSaving(false);
    }
  };

  const handleReject = async (id, name) => {
    if (!window.confirm(`Reject and delete ${name}?`)) return;
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u._id !== id));
      alert(`❌ ${name} rejected`);
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  const toggleSelected = (id) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id],
    );
  };

  const uniqueValues = (field) =>
    [...new Set(users.map((u) => u[field]).filter(Boolean))].sort();

  const filtered = users.filter(
    (u) => {
      const searchText = search.trim().toLowerCase();
      const matchesSearch =
        !searchText ||
        (u.nameEnglish || "").toLowerCase().includes(searchText) ||
        (u.email || "").toLowerCase().includes(searchText) ||
        (u.mobileNumber || "").includes(searchText) ||
        (u.traineeRollNumber || "").toLowerCase().includes(searchText) ||
        (u.rollNumber || "").toLowerCase().includes(searchText);

      const matchesRank = !rankFilter || u.rank === rankFilter;
      const matchesZone = !zoneFilter || u.zone === zoneFilter;
      const matchesBlood = !bloodFilter || u.bloodGroup === bloodFilter;

      let matchesDate = true;
      if (dateFrom || dateTo) {
        if (!u.createdAt) return false;
        const created = new Date(u.createdAt);
        if (dateFrom) matchesDate = matchesDate && created >= new Date(`${dateFrom}T00:00:00`);
        if (dateTo) matchesDate = matchesDate && created <= new Date(`${dateTo}T23:59:59`);
      }

      return matchesSearch && matchesRank && matchesZone && matchesBlood && matchesDate;
    },
  );

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((u) => selectedIds.includes(u._id));
  const someFilteredSelected =
    filtered.some((u) => selectedIds.includes(u._id)) && !allFilteredSelected;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someFilteredSelected;
    }
  }, [someFilteredSelected, filtered.length]);

  const toggleSelectAllFiltered = () => {
    const filteredIds = filtered.map((u) => u._id);
    setSelectedIds((current) =>
      allFilteredSelected
        ? current.filter((id) => !filteredIds.includes(id))
        : [...new Set([...current, ...filteredIds])],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setRankFilter("");
    setZoneFilter("");
    setBloodFilter("");
    setDateFrom("");
    setDateTo("");
  };

  const handleBulkAction = async (action) => {
    if (selectedIds.length === 0) {
      alert("Please select at least one user.");
      return;
    }
    if (action === "accept" && !bulkClassId) {
      alert("Please select a class for the trainees.");
      return;
    }

    const actionLabel = action === "accept" ? "Accept" : "Reject and delete";
    if (!window.confirm(`${actionLabel} ${selectedIds.length} selected user(s)?`)) return;

    setBulkSaving(true);
    const results = await Promise.allSettled(
      selectedIds.map((id) =>
        action === "accept"
          ? acceptUser(id, bulkClassId)
          : deleteUser(id),
      ),
    );
    const successfulIds = selectedIds.filter(
      (_, index) => results[index].status === "fulfilled",
    );
    const issuedCredentials =
      action === "accept"
        ? results
            .map((result, index) =>
              result.status === "fulfilled"
                ? {
                    ...result.value.credentials,
                    nameEnglish:
                      users.find((user) => user._id === selectedIds[index])
                        ?.nameEnglish || "",
                  }
                : null,
            )
            .filter(Boolean)
        : [];
    const failedCount = results.length - successfulIds.length;

    setUsers((current) =>
      action === "accept"
        ? current.filter((u) => !successfulIds.includes(u._id))
        : current.filter((u) => !successfulIds.includes(u._id)),
    );
    setSelectedIds([]);
    setBulkAction("");
    setBulkClassId("");
    setBulkSaving(false);
    if (issuedCredentials.length) setCredentials(issuedCredentials);

    if (failedCount === 0) {
      alert(`✅ ${successfulIds.length} user(s) ${action === "accept" ? "accepted" : "rejected"} successfully.`);
    } else {
      alert(`⚠️ ${successfulIds.length} succeeded, ${failedCount} failed.`);
      loadUsers();
    }
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>Unverified Users ({users.length})</h2>
        <div className="users-header-actions">
          {selectedIds.length > 0 && (
            <>
              <span className="selected-count">{selectedIds.length} selected</span>
              <select
                value={bulkAction}
                onChange={(e) => {
                  setBulkAction(e.target.value);
                  setBulkClassId("");
                }}
                className="bulk-action-select"
                aria-label="Bulk action"
              >
                <option value="">Bulk Action</option>
                <option value="accept">Accept Selected</option>
                <option value="reject">Reject Selected</option>
              </select>
              {bulkAction === "accept" && (
                <select
                  value={bulkClassId}
                  onChange={(e) => setBulkClassId(e.target.value)}
                  className="bulk-action-select"
                  aria-label="Class for accepted trainees"
                  required
                >
                  <option value="">Select class</option>
                  {classes.map((trainingClass) => (
                    <option key={trainingClass._id} value={trainingClass._id}>
                      {trainingClass.name}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                className="bulk-btn"
                disabled={bulkSaving}
                onClick={() => {
                  if (!bulkAction) {
                    alert("Please choose Accept or Reject.");
                    return;
                  }
                  handleBulkAction(bulkAction);
                }}
              >
                {bulkSaving ? "Processing..." : "Apply"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="users-filters">
        <input
          type="text"
          placeholder="Search name, email, mobile or roll no..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={rankFilter} onChange={(e) => setRankFilter(e.target.value)} className="filter-select">
          <option value="">All Ranks</option>
          {uniqueValues("rank").map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={zoneFilter} onChange={(e) => setZoneFilter(e.target.value)} className="filter-select">
          <option value="">All Zones</option>
          {uniqueValues("zone").map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={bloodFilter} onChange={(e) => setBloodFilter(e.target.value)} className="filter-select">
          <option value="">All Blood Groups</option>
          {uniqueValues("bloodGroup").map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="filter-input" aria-label="From date" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="filter-input" aria-label="To date" />
        <button type="button" className="clear-filter-btn" onClick={clearFilters}>Clear Filters</button>
      </div>

      {loading ? (
        <div
          style={{ textAlign: "center", padding: "40px", color: "var(--gold)" }}
        >
          Loading...
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#ef4444" }}>
          ❌ {error}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="users-table">
            <thead>
              <tr>
                <th className="checkbox-column">
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allFilteredSelected}
                    disabled={filtered.length === 0}
                    onChange={toggleSelectAllFiltered}
                    aria-label="Select all filtered users"
                    title="Select all filtered users"
                  />
                </th>
                <th>#</th>
                <th>Roll No.</th>
                <th>UIN / PF No.</th>
                <th>Registration No</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Designation / Rank</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Zone</th>
                <th>Blood</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u._id}>
                  <td className="checkbox-column">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(u._id)}
                      onChange={() => toggleSelected(u._id)}
                      aria-label={`Select ${u.nameEnglish || "user"}`}
                    />
                  </td>
                  <td>{i + 1}</td>
                  <td>{u.traineeRollNumber || "-"}</td>
                  <td>{u.rollNumber || "-"}</td>
                  <td>{u.registrationNumber || "—"}</td>
                  <td>
                    {u.photo ? (
                      <img
                        src={u.photo}
                        alt={`${u.nameEnglish || "Trainee"} photo`}
                        style={{
                          width: "44px",
                          height: "44px",
                          objectFit: "cover",
                          borderRadius: "50%",
                        }}
                      />
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>{u.nameEnglish || "-"}</td>
                  <td>{u.rank || "-"}</td>
                  <td>{u.mobileNumber || "-"}</td>
                  <td>{u.email || "-"}</td>
                  <td>{u.zone || "-"}</td>
                  <td>{u.bloodGroup || "-"}</td>
                  <td>
                    {u.createdAt
                      ? new Date(u.createdAt).toLocaleDateString("en-IN")
                      : "-"}
                  </td>
                  <td className="action-cell">
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(u)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-accept"
                      onClick={() => handleAccept(u)}
                    >
                      Accept
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => handleReject(u._id, u.nameEnglish)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="14" className="empty-row">
                    No unverified users
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {editingUser && (
        <div
          className="modal-overlay"
          onClick={() => !editSaving && setEditingUser(null)}
        >
          <div className="modal-box" onClick={(event) => event.stopPropagation()}>
            <h3>Edit Trainee Details</h3>
            <label htmlFor="unverified-user-rank">Designation / Rank</label>
            <input
              id="unverified-user-rank"
              value={editingUser.rank}
              onChange={(event) =>
                setEditingUser({ ...editingUser, rank: event.target.value })
              }
              placeholder="Designation / Rank"
            />
            <label htmlFor="unverified-user-battalion">RPSF Battalion</label>
            <input
              id="unverified-user-battalion"
              value={editingUser.battalion}
              onChange={(event) =>
                setEditingUser({
                  ...editingUser,
                  battalion: event.target.value,
                })
              }
              placeholder="RPSF Battalion"
            />
            <label htmlFor="unverified-user-employee-number">
              Employee Number
            </label>
            <input
              id="unverified-user-employee-number"
              value={editingUser.employeeNumber}
              onChange={(event) =>
                setEditingUser({
                  ...editingUser,
                  employeeNumber: event.target.value,
                })
              }
              placeholder="Employee Number"
            />
            <label htmlFor="unverified-user-class">Class</label>
            <select
              id="unverified-user-class"
              value={editingUser.classId}
              onChange={(event) => {
                const classId = event.target.value || "";
                const courseMatchesClass = courses.some(
                  (course) =>
                    course._id === editingUser.enrollmentCourseId &&
                    (course.classIds || []).some(
                      (assignedClassId) =>
                        (assignedClassId?._id || assignedClassId).toString() ===
                        classId,
                    ),
                );
                setEditingUser({
                  ...editingUser,
                  classId,
                  enrollmentCourseId: courseMatchesClass
                    ? editingUser.enrollmentCourseId
                    : "",
                });
              }}
            >
              <option value="">No class assigned</option>
              {classes.map((trainingClass) => (
                <option key={trainingClass._id} value={trainingClass._id}>
                  {trainingClass.name}
                  {trainingClass.isActive === false ? " (Inactive)" : ""}
                </option>
              ))}
            </select>
            <label htmlFor="unverified-user-enrollment-number">
              Enrollment Number
            </label>
            <input
              id="unverified-user-enrollment-number"
              value={editingUser.enrollmentNumber}
              readOnly
              placeholder="Assigned automatically on verification"
            />
            <label htmlFor="unverified-user-joining-date">Joining date</label>
            <input
              id="unverified-user-joining-date"
              type="date"
              value={editingUser.joiningDate}
              onChange={(event) =>
                setEditingUser({
                  ...editingUser,
                  joiningDate: event.target.value,
                })
              }
            />
            <label htmlFor="unverified-user-enrollment-course">Course</label>
            <select
              id="unverified-user-enrollment-course"
              value={editingUser.enrollmentCourseId}
              onChange={(event) =>
                setEditingUser({
                  ...editingUser,
                  enrollmentCourseId: event.target.value,
                })
              }
            >
              <option value="">No course assigned</option>
              {courses
                .filter((course) =>
                  (course.classIds || []).some(
                    (classId) =>
                      (classId?._id || classId).toString() ===
                      editingUser.classId?.toString(),
                  ),
                )
                .map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.name}
                  </option>
                ))}
            </select>
            {!editingUser.classId && (
              <small>Select a class before assigning an enrollment course.</small>
            )}
            <label htmlFor="unverified-user-enrollment-batch">Batch</label>
            <input
              id="unverified-user-enrollment-batch"
              value={editingUser.enrollmentBatch}
              onChange={(event) =>
                setEditingUser({
                  ...editingUser,
                  enrollmentBatch: event.target.value,
                })
              }
              placeholder="Batch (optional)"
            />
            {editError && <p className="form-error">❌ {editError}</p>}
            <div className="modal-actions">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                disabled={editSaving}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary"
                onClick={saveEdit}
                disabled={editSaving}
              >
                {editSaving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {acceptingUser && (
        <div
          className="modal-overlay"
          onClick={() => setAcceptingUser(null)}
        >
          <div className="modal-box" onClick={(event) => event.stopPropagation()}>
            <h3>Assign Class — {acceptingUser.nameEnglish}</h3>
            <label htmlFor="accept-trainee-class">Class</label>
            <select
              id="accept-trainee-class"
              value={acceptingClassId}
              onChange={(event) => setAcceptingClassId(event.target.value)}
              required
            >
              <option value="">Select class</option>
              {classes.map((trainingClass) => (
                <option key={trainingClass._id} value={trainingClass._id}>
                  {trainingClass.name}
                </option>
              ))}
            </select>
            {classes.length === 0 && (
              <p>No classes are available. Create a class before accepting trainees.</p>
            )}
            {acceptError && <p className="form-error">❌ {acceptError}</p>}
            <div className="modal-actions">
              <button
                type="button"
                onClick={() => setAcceptingUser(null)}
                disabled={acceptSaving}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary"
                onClick={confirmAccept}
                disabled={acceptSaving || classes.length === 0}
              >
                {acceptSaving ? "Accepting..." : "Accept Trainee"}
              </button>
            </div>
          </div>
        </div>
      )}
      <CredentialReveal
        credentials={credentials}
        onClose={() => setCredentials(null)}
      />
    </div>
  );
}
