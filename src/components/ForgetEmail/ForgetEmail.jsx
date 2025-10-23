import React, { use, useState } from "react";
import styles from "./ForgetEmail.module.css";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import logo from "./../../assets/Vector.jpg";
import axios from "axios";

export default function ForgetEmail() {
  let navigate = useNavigate();

  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = () => {
    if (email) {
      console.log("Sending reset code to:", email);
      // Handle form submission here
      forgetPassword(email);
    }
  };

  async function forgetPassword(email) {
    return await axios
      .post("/api/Auth/forgot-password", { email })
      .then((res) => {
        console.log(res);
        setErrorMessage(res.data.message);
       
        
        navigate("/verificationCode", { state: { email: email }  });
      })
      .catch((err) => {
        console.log(err);
        setErrorMessage(err.response.data.message);
      });
  }

  return (
    <>
      <div className="min-h-screen bg-light d-flex align-items-center justify-content-center p-3 my-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4">
              <div className="text-center mb-5">
                {/* Logo */}
                <div width="80" height="80" className="my-5">
                  <img src={logo} alt="" />
                </div>

                {/* Title and Description */}
                <h2
                  className="fw-bold mb-3"
                  style={{ fontSize: "1.75rem", color: "#2c2c2c" }}
                >
                  {t("Forgot Password?")}
                </h2>
                <p
                  className="text-muted mb-4"
                  style={{ fontSize: "0.95rem", lineHeight: "1.5" }}
                >
                  {t("Please enter your email addresslinked with your account")}
                </p>
              </div>

              {/* Form */}
              <div>
                <div className="mb-4">
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder={t("email")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      backgroundColor: "#f8f9fa",
                      border: "none",
                      borderRadius: "8px",
                      padding: "16px 20px",
                      fontSize: "16px",
                      color: "#495057",
                    }}
                  />
                                {errorMessage ? <div className="alert alert-danger text-center">{errorMessage}</div> : null}

                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn btn-primary w-100 py-3"
                  style={{
                    backgroundColor: "#4a90e2",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: "500",
                    transition: "all 0.3s ease",
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = "#357abd";
                    e.target.style.transform = "translateY(-1px)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = "#4a90e2";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  {t("Send Code")}
                </button>
              </div>

              {/* Additional Links */}
              <div className="text-center mt-4">
                <Link
                  to="/login"
                  className="text-decoration-none"
                  style={{ color: "#6c757d", fontSize: "14px" }}
                  onMouseOver={(e) => (e.target.style.color = "#4a90e2")}
                  onMouseOut={(e) => (e.target.style.color = "#6c757d")}
                >
                  {t("Back to Login")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Custom styles */}
        <style jsx>{`
          .form-control:focus {
            background-color: #f8f9fa !important;
            border-color: #4a90e2 !important;
            box-shadow: 0 0 0 0.2rem rgba(74, 144, 226, 0.25) !important;
          }

          @media (max-width: 576px) {
            .container {
              padding: 0 20px;
            }
          }

          @media (max-height: 700px) {
            .min-h-screen {
              padding: 40px 0;
              min-height: auto;
            }
          }

          /* Smooth transitions */
          .btn-primary {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
          }

          .btn-primary:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(74, 144, 226, 0.4);
          }

          .btn-primary:active {
            transform: translateY(0);
          }

          /* Input animations */
          .form-control {
            transition: all 0.3s ease;
          }

          .form-control:focus {
            transform: translateY(-1px);
          }
        `}</style>
      </div>
    </>
  );
}
