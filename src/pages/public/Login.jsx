import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminLogin, userLogin } from "../../utils/api.js";

export default function Login() {
  const [form, setForm] = useState({ input: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const detectType = (value) => {
    if (value.includes("@")) return "admin";
    if (/^\d{10}$/.test(value) || /^RPSF-\d{4}-\d{4,}$/i.test(value)) {
      return "user";
    }
    return "unknown";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const input = form.input.trim();
    const { password } = form;

    if (!input || !password) {
      setError("Please enter both fields.");
      return;
    }

    const type = detectType(input);
    setLoading(true);
    setError("");

    try {
      if (type === "admin") {
        const data = await adminLogin(input, password);
        localStorage.setItem("rpsf_login_token", data.token);
        localStorage.setItem("rpsf_login_name", data.admin?.name || input);
        localStorage.setItem("rpsf_login_role", "admin");
        localStorage.removeItem("rpsf_user_token");
        navigate("/admin");
      } else if (type === "user") {
        const data = await userLogin(input, password);
        localStorage.setItem("rpsf_user_token", data.token);
        localStorage.setItem("rpsf_user_name", data.user?.name || input);
        localStorage.setItem("rpsf_login_role", "user");
        localStorage.removeItem("rpsf_login_token");
        navigate("/user/dashboard");
      } else {
        setError(
          "Enter an admin email, trainee registration number, or 10-digit mobile.",
        );
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-panel">
        <div className="login-branding">
          <Link to="/">← Back to home</Link>
          <div>
            <p lang="sa">तपसा शौर्यसन्धानम्</p>
            <h2>Railway Protection Special Force</h2>
            <p>Training Centre, Rajahi Camp, Gorakhpur</p>
          </div>
        </div>

        <section className="login-card">
          <header>
            <img src="/rpsf-logo.jpg" alt="RPSF" width="54" height="54" />
            <h1>Portal Login</h1>
          </header>

          <form onSubmit={handleSubmit} className="login-form">
            <div>
              <label htmlFor="input">Email, registration number or mobile</label>
              <input
                id="input"
                type="text"
                name="input"
                value={form.input}
                onChange={handleChange}
                placeholder="Enter your login ID"
                autoComplete="username"
                autoCapitalize="none"
                required
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-describedby="password-hint"
                  required
                />
                <button
                  type="button"
                  className="pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
              <small id="password-hint">
                New trainees use PAN. Existing trainees can use their password
                or date of birth (DDMMYYYY).
              </small>
            </div>

            {error && <p role="alert">{error}</p>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Logging in…" : "Login"}
            </button>
          </form>

          <p>New trainee? <Link to="/register">Register here</Link></p>
          <nav aria-label="Railway portals">
            <a href="https://rtionline.gov.in/" target="_blank" rel="noreferrer">
              RTI Portal ↗
            </a>
            <a
              href="https://railmadad.indianrailways.gov.in/madad/final/home.jsp"
              target="_blank"
              rel="noreferrer"
            >
              Rail Madad Portal ↗
            </a>
          </nav>
        </section>
      </div>
    </main>
  );
}
