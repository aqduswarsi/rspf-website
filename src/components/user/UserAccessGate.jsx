import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getUserProfile } from "../../utils/api.js";

export default function UserAccessGate() {
  const location = useLocation();
  const token = localStorage.getItem("rpsf_user_token");
  const [session, setSession] = useState({
    loading: true,
    error: "",
  });

  useEffect(() => {
    let active = true;
    if (!token) {
      setSession({
        loading: false,
        error: "",
      });
      return () => {
        active = false;
      };
    }

    setSession((current) => ({ ...current, loading: true, error: "" }));
    getUserProfile()
      .then(() => {
        if (!active) return;
        setSession({ loading: false, error: "" });
      })
      .catch((error) => {
        if (!active) return;
        setSession({
          loading: false,
          error: error.message || "Unable to verify your account",
        });
      });

    return () => {
      active = false;
    };
  }, [token, location.pathname]);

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
  return <Outlet />;
}
