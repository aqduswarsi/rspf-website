import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../../components/user/UserSidebar";
import UserTopbar from "../../components/user/UserTopbar";
import {
  getUserProfile,
  getUserDashboardStats,
  getMyResults,
  getAllNews,
  getMyAttendance,
} from "../../utils/api.js";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    passed: 0,
    failed: 0,
    pending: 0,
  });
  const [recentResults, setRecentResults] = useState([]);
  const [news, setNews] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("rpsf_user_token");
    if (!token) {
      navigate("/login");
      return;
    }
    load();
  }, [navigate]);

  const load = async () => {
    try {
      const [userData, statsData, resultsData, newsData, attendanceData] =
        await Promise.all([
          getUserProfile(),
          getUserDashboardStats().catch(() => ({
            total: 0,
            passed: 0,
            failed: 0,
            pending: 0,
          })),
          getMyResults().catch(() => []),
          getAllNews().catch(() => []),
          getMyAttendance().catch(() => null),
        ]);
      setUser(userData);
      setStats(statsData);
      setRecentResults(resultsData.slice(0, 3)); // top 3
      setNews(newsData.slice(0, 2)); // top 2
      setAttendance(attendanceData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <UserSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="admin-main">
          <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="admin-content">
            <div
              style={{
                padding: "80px",
                textAlign: "center",
                color: "var(--gold)",
              }}
            >
              Loading...
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-layout">
        <UserSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="admin-main">
          <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="admin-content">
            <div
              style={{ padding: "80px", textAlign: "center", color: "#ef4444" }}
            >
              ❌ {error}
            </div>
          </main>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Exams",
      value: stats.total,
      color:
        "linear-gradient(135deg, rgba(139,0,0,0.35), rgba(212,175,55,0.08))",
    },
    {
      label: "Passed",
      value: stats.passed,
      color:
        "linear-gradient(135deg, rgba(74,222,128,0.15), rgba(212,175,55,0.05))",
    },
    {
      label: "Failed",
      value: stats.failed,
      color:
        "linear-gradient(135deg, rgba(239,68,68,0.15), rgba(212,175,55,0.05))",
    },
    {
      label: "Pending",
      value: stats.pending,
      color:
        "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(212,175,55,0.05))",
    },
  ];

  const formatDate = (d) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusColor = (status) => {
    if (status === "Pass") return "#4ade80";
    if (status === "Fail") return "#ef4444";
    return "#f59e0b";
  };

  return (
    <div className="admin-layout">
      <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-main">
        <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="admin-content">
          {/* ============ Welcome Banner ============ */}
          <div
            className="referral-block"
            style={{
              textAlign: "center",
              padding: "30px 20px",
              background: "rgba(11, 37, 69, 0.04)",
              border: "1px solid rgba(11, 37, 69, 0.08)",
            }}
          >
            <h2
              style={{
                color: "var(--navy)",
                margin: "0 0 8px",
                fontFamily: "'Rajdhani', sans-serif",
                letterSpacing: "2px",
                fontSize: "24px",
              }}
            >
              Welcome, {user?.nameEnglish || "Member"}
            </h2>
            <p
              style={{
                color: "var(--navy)",
                margin: 0,
                fontSize: "14px",
                letterSpacing: "1px",
                background: "rgba(255, 153, 102, 0.12)",
                display: "inline-block",
                padding: "8px 18px",
                borderRadius: "6px",
              }}
            >
              RPSF MEMBER DASHBOARD
            </p>
          </div>

          {/* ============ Stats Cards ============ */}
          <div className="stats-grid">
            {statCards.map((s, i) => (
              <div className="stat-box" key={i} style={{ background: s.color }}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-footer">
                  View <span>➜</span>
                </div>
                <div className="stat-chart">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            ))}
          </div>

          {/* ============ Two Column Info ============ */}
          <div
            style={{
              marginTop: "24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {/* Profile Card */}
            <div className="users-page">
              <div className="users-header">
                <h2>👤 My Profile</h2>
              </div>
              <table className="users-table" style={{ minWidth: 0 }}>
                <tbody>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Registration Number
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.registrationNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Enrollment Number
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.enrollmentNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Joining Date
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {formatDate(user?.joiningDate)}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Enrollment Course
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.enrollmentCourseId?.name || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Batch
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.enrollmentBatch || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Roll No.
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.traineeRollNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      UIN / PF No.
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.rollNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Name
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.nameEnglish || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Designation / Rank
                    </td>
                    <td style={{ color: "var(--ink)" }}>{user?.rank || "—"}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Date of Birth
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.dateOfBirth || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      RPSF Battalion
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.battalion || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Employee Number
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.employeeNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Educational Qualification
                    </td>
                    <td style={{ color: "var(--ink)", whiteSpace: "pre-wrap" }}>
                      {user?.educationalQualification || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Phone
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.mobileNumber || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Email
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.email || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Blood Group
                    </td>
                    <td style={{ color: "var(--ink)" }}>
                      {user?.bloodGroup || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Zone
                    </td>
                    <td style={{ color: "var(--ink)" }}>{user?.zone || "—"}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Present Address
                    </td>
                    <td style={{ color: "var(--ink)", whiteSpace: "pre-wrap" }}>
                      {user?.presentAddress || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "var(--navy)", fontWeight: 600 }}>
                      Permanent Address
                    </td>
                    <td style={{ color: "var(--ink)", whiteSpace: "pre-wrap" }}>
                      {user?.permanentAddress || "—"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Recent Results Card */}
            <div className="users-page">
              <div className="users-header">
                <h2>📊 Recent Results</h2>
              </div>
              {recentResults.length === 0 ? (
                <p
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "var(--muted)",
                    fontSize: "13px",
                  }}
                >
                  No exam results yet.
                </p>
              ) : (
                recentResults.map((r) => (
                  <div
                    key={r._id}
                    style={{
                      padding: "14px",
                      background: "rgba(139,0,0,0.12)",
                      borderLeft: `3px solid ${statusColor(r.status)}`,
                      borderRadius: "6px",
                      marginBottom: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <strong
                        style={{ color: "var(--navy)", fontSize: "13px" }}
                      >
                        {r.examId?.title || "Exam"}
                      </strong>
                      <span
                        style={{
                          fontSize: "11px",
                          color: statusColor(r.status),
                          fontWeight: 700,
                        }}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12px",
                        color: "var(--ink)",
                      }}
                    >
                      Score:{" "}
                      <strong style={{ color: "var(--navy)" }}>
                        {r.totalScore}/{r.maxScore}
                      </strong>{" "}
                      ({r.percentage}%) • {formatDate(r.createdAt)}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Attendance Card - NEW */}
            <div className="users-page">
              <div className="users-header">
                <h2>📅 My Attendance</h2>
              </div>
              {!attendance ? (
                <p
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "var(--muted)",
                    fontSize: "13px",
                  }}
                >
                  No attendance data available.
                </p>
              ) : (
                <>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                      gap: "10px",
                      marginBottom: "16px",
                    }}
                  >
                    <div
                      style={{
                        padding: "12px",
                        background: "rgba(212,175,55,0.1)",
                        borderRadius: "6px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                        Percentage
                      </div>
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "var(--navy)",
                        }}
                      >
                        {attendance.summary?.percentage ?? 0}%
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "12px",
                        background: "rgba(74,222,128,0.1)",
                        borderRadius: "6px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                        Present
                      </div>
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "#16a34a",
                        }}
                      >
                        {attendance.summary?.present ?? 0}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "12px",
                        background: "rgba(239,68,68,0.1)",
                        borderRadius: "6px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                        Absent
                      </div>
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "#dc2626",
                        }}
                      >
                        {attendance.summary?.absent ?? 0}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "12px",
                        background: "rgba(245,158,11,0.1)",
                        borderRadius: "6px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                        Leave
                      </div>
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "#d97706",
                        }}
                      >
                        {attendance.summary?.leave ?? 0}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "12px",
                        background: "rgba(11,37,69,0.08)",
                        borderRadius: "6px",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "11px", color: "var(--muted)" }}>
                        Half day
                      </div>
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "var(--navy)",
                        }}
                      >
                        {attendance.summary?.halfDay ?? 0}
                      </div>
                    </div>
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "11px" }}>
                    Half days count as half attendance; leave days are excluded
                    from the percentage.
                  </p>

                  <h4
                    style={{
                      margin: "0 0 8px",
                      fontSize: "13px",
                      color: "var(--navy)",
                    }}
                  >
                    Recent History
                  </h4>
                  {!attendance.history || attendance.history.length === 0 ? (
                    <p style={{ color: "var(--muted)", fontSize: "12px" }}>
                      No attendance marked yet.
                    </p>
                  ) : (
                    <div style={{ maxHeight: "200px", overflowY: "auto" }}>
                      <table
                        className="users-table"
                        style={{ minWidth: 0, fontSize: "12px" }}
                      >
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Remark</th>
                          </tr>
                        </thead>
                        <tbody>
                          {attendance.history.map((row) => (
                            <tr key={row._id}>
                              <td>{formatDate(row.date)}</td>
                              <td>
                                <span
                                  style={{
                                    padding: "2px 8px",
                                    borderRadius: "4px",
                                    fontSize: "11px",
                                    fontWeight: 700,
                                    color: "#fff",
                                    background:
                                      row.status === "present"
                                        ? "#16a34a"
                                        : row.status === "absent"
                                          ? "#dc2626"
                                          : row.status === "half-day"
                                            ? "var(--navy)"
                                            : "#d97706",
                                  }}
                                >
                                  {row.status
                                    ? row.status.replace("-", " ").toUpperCase()
                                    : "REMARK ONLY"}
                                </span>
                              </td>
                              <td>{row.remark || "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* News Card */}
            <div className="users-page">
              <div className="users-header">
                <h2>📰 Latest News</h2>
              </div>
              {news.length === 0 ? (
                <p
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "var(--muted)",
                    fontSize: "13px",
                  }}
                >
                  No news available.
                </p>
              ) : (
                news.map((n) => (
                  <div
                    key={n._id}
                    style={{
                      padding: "14px",
                      background: "rgba(139,0,0,0.12)",
                      borderLeft: "3px solid var(--gold)",
                      borderRadius: "6px",
                      marginBottom: "10px",
                    }}
                  >
                    <strong
                      style={{
                        color: "var(--navy)",
                        fontSize: "13px",
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {n.title}
                    </strong>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12px",
                        color: "var(--ink)",
                        lineHeight: 1.6,
                      }}
                    >
                      {n.description || n.content || ""}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
