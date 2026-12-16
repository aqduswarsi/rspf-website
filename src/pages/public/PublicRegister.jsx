import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { publicRegister } from "../../utils/api.js";

import TraineeForm from "../../components/shared/TraineeForm";

export default function PublicRegister() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  const register = async (payload) => {
    await publicRegister(payload);
    setName(payload.nameEnglish);
    setSubmitted(true);
  };

  // Auto redirect to home after 5 sec on success
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted, navigate]);

  if (submitted) {
    return (
      <div className="public-register-wrapper">
        <style>{`
          .public-register-wrapper {
            min-height: 100vh;
            background: var(--dark-bg);
            padding: 40px 20px 60px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .public-register-card {
            max-width: 520px;
            margin: 0 auto;
            padding: 50px 40px;
            background: linear-gradient(135deg, rgba(139,0,0,0.15), rgba(212,175,55,0.05));
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 20px;
            text-align: center;
            animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          }
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.7) translateY(30px); }
            60% { opacity: 1; transform: scale(1.03) translateY(-5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .success-icon {
            font-size: 80px;
            display: inline-block;
            margin-bottom: 16px;
            animation: bounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
          }
          @keyframes bounceIn {
            0% { opacity: 0; transform: scale(0.3) rotate(-20deg); }
            50% { opacity: 1; transform: scale(1.2) rotate(10deg); }
            70% { transform: scale(0.95) rotate(-5deg); }
            100% { opacity: 1; transform: scale(1) rotate(0); }
          }
          .public-register-card h2 {
            color: var(--gold);
            font-family: 'Rajdhani', sans-serif;
            font-size: 28px;
            letter-spacing: 3px;
            margin: 12px 0 20px;
            text-transform: uppercase;
            font-weight: 800;
          }
          .public-register-card p {
            color: rgba(255, 255, 255, 0.85);
            font-size: 15px;
            line-height: 1.8;
            margin: 10px 0;
          }
          .public-register-card strong { color: var(--gold); }
          .public-register-card .muted {
            color: rgba(255, 255, 255, 0.6);
            font-size: 14px;
          }
          .public-register-card .redirect-note {
            color: rgba(212, 175, 55, 0.8);
            font-size: 13px;
            margin-top: 24px;
            letter-spacing: 1px;
            font-style: italic;
          }
          .public-register-card .progress-bar {
            width: 100%;
            height: 4px;
            background: rgba(212, 175, 55, 0.15);
            border-radius: 4px;
            margin-top: 12px;
            overflow: hidden;
          }
          .public-register-card .progress-bar span {
            display: block;
            height: 100%;
            background: linear-gradient(90deg, var(--maroon-light), var(--gold));
            animation: progressFill 5s linear forwards;
          }
          @keyframes progressFill {
            from { width: 0%; }
            to { width: 100%; }
          }
          .public-btn-primary {
            padding: 14px 40px;
            background: linear-gradient(135deg, var(--maroon), var(--maroon-light));
            color: var(--gold);
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 10px;
            font-weight: 700;
            font-size: 14px;
            letter-spacing: 1px;
            cursor: pointer;
            transition: all 0.3s;
            font-family: 'Outfit', sans-serif;
            margin-top: 24px;
          }
          .public-btn-primary:hover {
            background: linear-gradient(135deg, var(--gold-dark), var(--gold));
            color: var(--dark-bg);
            box-shadow: 0 10px 30px rgba(212, 175, 55, 0.5);
            transform: translateY(-3px);
          }
        `}</style>

        <div className="public-register-card success">
          <div className="success-icon">✅</div>
          <h2>Registration Successful</h2>
          <p>
            Thank you <strong>{name || "Candidate"}</strong>!
          </p>
          <p className="muted">
            Your registration has been submitted successfully.
            <br />
            Please wait for admin verification.
            <br />
            After approval, sign in with your mobile number and PAN.
          </p>
          <p className="redirect-note">
            Redirecting to home in 5 seconds...
          </p>
          <div className="progress-bar">
            <span />
          </div>
          <button
            className="public-btn-primary"
            onClick={() => navigate("/")}
          >
            Go to Home Now
          </button>
        </div>
      </div>
    );
  }

  // ============ FORM ============
  return (
    <div className="public-register-wrapper">
      <div className="public-register-header">
        <img src="/rpsf-logo.jpg" alt="RPSF" className="public-register-logo" />
        <h1>RPSF Registration Form</h1>
        <p>RPSF TRAINING CENTER RAJAHI CAMP GORAKHPUR</p>
        <p className="motto">तपसा शौर्यसन्धानम्</p>
      </div>

      <TraineeForm isPublic onSubmit={register} />

      {/* ============ CSS ============ */}
      <style>{`
        .public-register-wrapper {
          min-height: 100vh;
          background: var(--dark-bg);
          padding: 40px 20px 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .public-register-header {
          text-align: center;
          margin-bottom: 30px;
          max-width: 700px;
        }

        .public-register-logo {
          width: 90px;
          height: 90px;
          object-fit: contain;
          border-radius: 50%;
          border: 3px solid var(--gold);
          box-shadow: 0 0 30px rgba(212, 175, 55, 0.4);
          margin-bottom: 16px;
          animation: float 4s ease-in-out infinite;
        }

        .public-register-header h1 {
          color: var(--gold);
          font-family: 'Rajdhani', sans-serif;
          font-size: 32px;
          letter-spacing: 3px;
          margin: 0 0 8px;
          text-transform: uppercase;
        }

        .public-register-header p {
          color: rgba(255, 255, 255, 0.6);
          margin: 4px 0;
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .public-register-header .motto {
          color: var(--gold);
          font-style: italic;
          font-size: 14px;
          letter-spacing: 1px;
          text-transform: none;
        }

        .public-form {
          width: 100%;
          max-width: 1100px;
        }

        /* ============ PLACEHOLDER — WHITE ============ */
        .public-form input::placeholder,
        .public-form textarea::placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
          opacity: 1 !important;
        }

        .public-form input::-webkit-input-placeholder,
        .public-form textarea::-webkit-input-placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
        }

        .public-form input::-moz-placeholder,
        .public-form textarea::-moz-placeholder {
          color: rgba(255, 255, 255, 0.55) !important;
        }

        /* ============ SUBMIT BUTTON HOVER ============ */
        .public-form .bio-form-actions button.primary {
          position: relative;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .public-form .bio-form-actions button.primary:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 12px 35px rgba(212, 175, 55, 0.5),
                      0 0 25px rgba(212, 175, 55, 0.3);
          letter-spacing: 2px;
        }

        .public-form .bio-form-actions button.primary:active:not(:disabled) {
          transform: translateY(-1px) scale(0.99);
        }

        /* Shine effect on hover */
        .public-form .bio-form-actions button.primary::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          transition: left 0.6s ease;
        }

        .public-form .bio-form-actions button.primary:hover:not(:disabled)::before {
          left: 100%;
        }

                /* Reset Button Hover */
        .public-form .bio-form-actions button.btn-reset {
          position: relative;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .public-form .bio-form-actions button.btn-reset:hover:not(:disabled) {
          background: rgba(212, 175, 55, 0.15);
          color: var(--gold);
          border-color: var(--gold);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25);
          letter-spacing: 2px;
        }

        .public-form .bio-form-actions button.btn-reset:active:not(:disabled) {
          transform: translateY(-1px) scale(0.99);
        }

        /* ============ SUCCESS CARD ANIMATION ============ */
        .public-register-card {
          max-width: 500px;
          margin: 60px auto;
          padding: 50px 40px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 16px;
          text-align: center;
          animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.7) translateY(30px);
          }
          60% {
            opacity: 1;
            transform: scale(1.03) translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .public-register-card h2 {
          color: var(--gold);
          font-family: 'Rajdhani', sans-serif;
          font-size: 24px;
          letter-spacing: 2px;
          margin: 16px 0;
        }

        .public-register-card p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          line-height: 1.8;
          margin: 8px 0;
        }

        .public-register-card .muted {
          color: rgba(255, 255, 255, 0.5);
        }

        .public-register-card .redirect-note {
          color: rgba(212, 175, 55, 0.7);
          font-size: 12px;
          margin-top: 24px;
          letter-spacing: 1px;
        }

        /* ============ SUCCESS ICON BOUNCE ============ */
        .success-icon {
          font-size: 60px;
          margin-bottom: 10px;
          display: inline-block;
          animation: bounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
          70% {
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* ============ INVALID ICON SHAKE ============ */
        .invalid-icon {
          font-size: 60px;
          margin-bottom: 10px;
          display: inline-block;
          animation: shake 0.6s ease;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        /* ============ BUTTONS ============ */
        .public-btn-primary {
          padding: 12px 30px;
          background: linear-gradient(135deg, var(--maroon), var(--maroon-light));
          color: var(--gold);
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 8px;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s;
          font-family: 'Outfit', sans-serif;
        }

        .public-btn-primary:hover {
          background: linear-gradient(135deg, var(--gold-dark), var(--gold));
          color: var(--dark-bg);
          box-shadow: 0 8px 28px rgba(212, 175, 55, 0.5);
          transform: translateY(-2px);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 700px) {
          .public-register-wrapper { padding: 20px 12px 40px; }
          .public-register-header h1 { font-size: 24px; letter-spacing: 2px; }
          .public-register-header p { font-size: 11px; }
          .public-register-card { padding: 30px 20px; margin: 30px auto; }
        }
      `}</style>
    </div>
  );
}
