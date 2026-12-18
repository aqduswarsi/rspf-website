import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAdminExamRegistrations } from "../../utils/api.js";

export default function AdminSidebar({ isOpen, onClose, reviewVersion }) {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("rpsf_login_role") || "admin";
  const isUserManagementActive =
    location.pathname.startsWith("/admin/users") ||
    location.pathname === "/admin/roll-list" ||
    location.pathname === "/admin/attendance";
  const isEducationActive = location.pathname.startsWith("/admin/education");
  const isExamActive = location.pathname.startsWith("/admin/exam");
  const isSupportActive = location.pathname.startsWith("/admin/support");
  const [usersOpen, setUsersOpen] = useState(isUserManagementActive);
  const [educationOpen, setEducationOpen] = useState(isEducationActive);
  const [examOpen, setExamOpen] = useState(isExamActive);
  const [supportOpen, setSupportOpen] = useState(isSupportActive);

  const handleLogout = () => {
    localStorage.removeItem("rpsf_user_token");
    localStorage.removeItem("rpsf_user_name");
    localStorage.removeItem("rpsf_login_token");
    localStorage.removeItem("rpsf_login_logged_in");
    localStorage.removeItem("rpsf_login_name");
    localStorage.removeItem("rpsf_login_role");
    navigate("/login");
  };

  const isUserPanel = role === "user";
  const [pendingCount, setPendingCount] = useState(null);

  useEffect(() => {
    if (isUserPanel || !examOpen) return;
    let active = true;
    getAdminExamRegistrations({ status: "pending" })
      .then((rows) => {
        if (active) setPendingCount(rows.length);
      })
      .catch(() => {
        if (active) setPendingCount(null);
      });
    return () => {
      active = false;
    };
  }, [isUserPanel, location.pathname, reviewVersion, examOpen]);

  return (
    <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
      <div className="admin-sidebar-brand">
        <h2>RPSF TC</h2>
      </div>

      <div className="admin-profile">
        <div className="admin-avatar" aria-hidden="true">
          {role === "user" ? "U" : "A"}
        </div>
        <div className="admin-profile-info">
          <strong>RPSF TC</strong>
          <span className="online-status">
            <span className="dot" /> Online
          </span>
        </div>
      </div>

      <nav className="admin-nav">
        {!isUserPanel ? (
          <>
            <div className="nav-section">MAIN NAVIGATION</div>
            <NavLink
              to="/admin"
              end
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/data-entry"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Data Entry
            </NavLink>

            <NavLink
              to="/admin/guest-lectures"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Guest Lecture
            </NavLink>

            <NavLink
              to="/admin/faculty-members"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Faculty Member
            </NavLink>

            <NavLink
              to="/admin/certificates"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Certificates
            </NavLink>
            <NavLink
              to="/admin/training-certificates"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Training Certificate
            </NavLink>
            <NavLink
              to="/admin/feedback"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Feedback Responses
            </NavLink>

            <div className="nav-section">USERS MANAGEMENT</div>
            <button
              type="button"
              className={`admin-nav-item admin-nav-toggle ${isUserManagementActive ? "active" : ""}`}
              aria-expanded={usersOpen}
              onClick={() => setUsersOpen((open) => !open)}
            >
              <span>User Management</span>
              <span
                className={`nav-chevron ${usersOpen ? "open" : ""}`}
                aria-hidden="true"
              >
                ›
              </span>
            </button>
            {usersOpen && (
              <div className="admin-nav-submenu">
                <NavLink
                  to="/admin/users/unverified"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  User Unverified
                </NavLink>
                <NavLink
                  to="/admin/users/verified"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  User Verified
                </NavLink>
                <NavLink
                  to="/admin/users/add"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Add User
                </NavLink>
                <NavLink
                  to="/admin/roll-list"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Roll List
                </NavLink>
                <NavLink
                  to="/admin/attendance"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Attendance
                </NavLink>
                <NavLink
                  to="/admin/events"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Add Events
                </NavLink>
                <NavLink
                  to="/admin/news"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Add News
                </NavLink>
                <NavLink
                  to="/admin/gallery"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Gallery
                </NavLink>
              </div>
            )}

            <div className="nav-section">EDUCATIONAL MANAGEMENT</div>
            <button
              type="button"
              className={`admin-nav-item admin-nav-toggle ${isEducationActive ? "active" : ""}`}
              aria-expanded={educationOpen}
              onClick={() => setEducationOpen((open) => !open)}
            >
              <span>Educational Management</span>
              <span
                className={`nav-chevron ${educationOpen ? "open" : ""}`}
                aria-hidden="true"
              >
                ›
              </span>
            </button>
            {educationOpen && (
              <div className="admin-nav-submenu">
                <NavLink
                  to="/admin/education/classes"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Class
                </NavLink>
                <NavLink
                  to="/admin/education/courses"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Course
                </NavLink>
                <NavLink
                  to="/admin/education/subjects"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Subject
                </NavLink>
                <NavLink
                  to="/admin/education/lessons/add"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Lessons
                </NavLink>
                <NavLink
                  to="/admin/education/lessons"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  All Lessons
                </NavLink>
              </div>
            )}

            <div className="nav-section">EXAM MANAGEMENT</div>
            <button
              type="button"
              className={`admin-nav-item admin-nav-toggle ${isExamActive ? "active" : ""}`}
              aria-expanded={examOpen}
              onClick={() => setExamOpen((open) => !open)}
            >
              <span>Exam Management</span>
              <span
                className={`nav-chevron ${examOpen ? "open" : ""}`}
                aria-hidden="true"
              >
                ›
              </span>
            </button>
            {examOpen && (
              <div className="admin-nav-submenu">
                <NavLink
                  to="/admin/exam/manage"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Exam
                </NavLink>
                <NavLink
                  to="/admin/exam/registrations"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Exam Registrations
                  {pendingCount !== null && (
                    <strong aria-label={`${pendingCount} pending registrations`}>
                      {" "}({pendingCount})
                    </strong>
                  )}
                </NavLink>
                <NavLink
                  to="/admin/exam/questions"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Question
                </NavLink>
                <NavLink
                  to="/admin/exam/reattempt-requests"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Reattempt Requests
                </NavLink>
                <NavLink
                  to="/admin/exam/results"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Manage Result
                </NavLink>
                <NavLink
                  to="/admin/exam/non-printed"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Non Printed Result
                </NavLink>
                <NavLink
                  to="/admin/exam/result-reports"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Result Reports
                </NavLink>
                <NavLink
                  to="/admin/exam/printed"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Printed Result
                </NavLink>
              </div>
            )}

            <div className="nav-section">SUPPORT</div>
            <button
              type="button"
              className={`admin-nav-item admin-nav-toggle ${isSupportActive ? "active" : ""}`}
              aria-expanded={supportOpen}
              onClick={() => setSupportOpen((open) => !open)}
            >
              <span>Support</span>
              <span
                className={`nav-chevron ${supportOpen ? "open" : ""}`}
                aria-hidden="true"
              >
                ›
              </span>
            </button>
            {supportOpen && (
              <div className="admin-nav-submenu">
                <NavLink
                  to="/admin/support/non-answered"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Non Answered Ticket
                </NavLink>
                <NavLink
                  to="/admin/support/answered"
                  onClick={onClose}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  Answered Ticket
                </NavLink>
              </div>
            )}

            <div className="nav-section">ACCOUNT</div>
            <NavLink
              to="/admin/change-password"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Change Password
            </NavLink>
            <NavLink
              to="/admin/contact-details"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Add Contact Details
            </NavLink>
          </>
        ) : (
          <>
            <div className="nav-section">MAIN NAVIGATION</div>
            <NavLink
              to="/user/dashboard"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/user/account"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              My Account
            </NavLink>
            <NavLink
              to="/user/class"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              My Class
            </NavLink>
            <NavLink
              to="/user/network"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              My Network
            </NavLink>
            <NavLink
              to="/user/scholarship"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Scholarship
            </NavLink>
            <NavLink
              to="/user/change-password"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Change Password
            </NavLink>
            <NavLink
              to="/user/support"
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              Support
            </NavLink>
          </>
        )}

        <button onClick={handleLogout} className="admin-nav-item logout">
          Logout
        </button>
      </nav>
    </aside>
  );
}
