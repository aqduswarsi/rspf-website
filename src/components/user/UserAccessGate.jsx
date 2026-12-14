import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getUserProfile } from "../../utils/api.js";

export default function UserAccessGate() {
  const location = useLocation();
  const token = localStorage.getItem("rpsf_user_token");
  const [session, setSession] = useState({
    loading: true,
    mustChangePassword: false,
    error: "",
  });

  useEffect(() => {
    let active = true;
    if (!token) {
      setSession({
        loading: false,
        mustChangePassword: false,
        error: "",
      });
      return () => {
        active = false;
      };
    }

    setSession((current) => ({ ...current, loading: true, error: "" }));
    getUserProfile()
      .then((profile) => {
        if (!active) return;
        const mustChangePassword = profile.mustChangePassword === true;
        localStorage.setItem(
          "rpsf_must_change_password",
          String(mustChangePassword),
        );
        setSession({ loading: false, mustChangePassword, error: "" });
      })
      .catch((error) => {
        if (!active) return;
        setSession({
          loading: false,
          mustChangePassword: false,
          error: error.message || "Unable to verify your account",
        });
      });

    return () => {
      active = false;
    };
  }, [token, location.pathname]);

  useEffect(() => {
    const handlePasswordChanged = () => {
      setSession({
        loading: false,
        mustChangePassword: false,
        error: "",
      });
    };
    window.addEventListener("rpsf-password-changed", handlePasswordChanged);
    return () =>
      window.removeEventListener(
        "rpsf-password-changed",
        handlePasswordChanged,
      );
  }, []);

  if (!token) return <Navigate to="/login" replace />;
  if (session.loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Checking account…</div>;
  }
  if (session.error) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>{session.error}</p>
        <a href="/login">Sign in again</a>
      </div>
    );
  }
  if (
    session.mustChangePassword &&
    location.pathname !== "/user/change-password"
  ) {
    return <Navigate to="/user/change-password" replace />;
  }

  return <Outlet />;
}
