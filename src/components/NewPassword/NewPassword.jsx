import React, { useState } from "react";
import styles from "./NewPassword.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function NewPassword() {

  const navigate = useNavigate();
    const { t } = useTranslation();
  
  const location = useLocation();
  let Email = location.state?.email || "";
  const [successMessage, setSuccessMessage] = useState(null);
     const [messageError, setMessageError] = useState(null)
  

  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    newPassword: false,
    confirmPassword: false,
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const validatePasswords = () => {
    const newErrors = {};

    if (!passwords.newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (passwords.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    }

    if (!passwords.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (passwords.newPassword !== passwords.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    let newData = {
      email: Email,
      newPassword: passwords.newPassword,
    };
    newPassworddd(newData);
    e.preventDefault();
    const newErrors = validatePasswords();

    console.log(newData);
    if (Object.keys(newErrors).length === 0) {
      console.log("Password reset successful");

      // Handle successful password reset
    } else {
      setErrors(newErrors);
    }
  };

  async function newPassworddd(newData) {
    return await axios
      .post("/api/Auth/reset-password", newData, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res);
        setSuccessMessage(res.data.message);
        
        navigate("/login");
      })
      .catch((err) => {
        console.log(err);
        setMessageError(err.response.data.message);
      });
  }

  return (
    <>
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
              <div className="card shadow-sm border-0">
                <div className="card-body p-4 p-sm-5">
                  {/* Logo */}
                  <div className="text-center mb-4">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-circle bg-dark mb-3"
                      style={{ width: "80px", height: "80px" }}
                    >
                      <svg
                        width="50"
                        height="50"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M50 10C72.091 10 90 27.909 90 50C90 72.091 72.091 90 50 90C38.954 90 28.954 85.454 21.818 78.182L35.455 64.545C39.545 68.636 45.455 71.364 52.273 71.364C63.636 71.364 72.727 62.273 72.727 50.909C72.727 39.545 63.636 30.455 52.273 30.455C45.455 30.455 39.545 33.182 35.455 37.273L21.818 23.636C28.954 16.364 38.954 10 50 10Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Title and Description */}
                  <div className="text-center mb-4">
                    <h4 className="fw-normal text-dark mb-2">
                      {t("Your new password must be unique from those previously used")}
                    </h4>
                  </div>
                  {successMessage ? (
                    <div className="alert alert-success text-center">
                      {successMessage}
                    </div>
                  ) : null}

                  {/* Form */}
                  <form onSubmit={handleSubmit}>
                    {/* New Password Field */}
                    <div className="mb-3">
                      <div className="position-relative">
                        <input
                          type={showPasswords.newPassword ? "text" : "password"}
                          className={`form-control form-control-lg border-0 bg-light ${
                            errors.newPassword ? "is-invalid" : ""
                          }`}
                          name= "newPassword"
                          placeholder={t("newPassword")}
                          value={passwords.newPassword}
                          onChange={handleInputChange}
                          style={{
                            paddingRight: "50px",
                            fontSize: "16px",
                          }}
                        />
                        <button
                          type="button"
                          className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                          onClick={() =>
                            togglePasswordVisibility("newPassword")
                          }
                          style={{ border: "none", background: "none" }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            {showPasswords.newPassword ? (
                              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                            ) : (
                              <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
                            )}
                          </svg>
                        </button>
                        {errors.newPassword && (
                          <div className="invalid-feedback">
                            {errors.newPassword}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div className="mb-4">
                      <div className="position-relative">
                        <input
                          type={
                            showPasswords.confirmPassword ? "text" : "password"
                          }
                          className={`form-control form-control-lg border-0 bg-light ${
                            errors.confirmPassword ? "is-invalid" : ""
                          }`}
                          name="confirmPassword"
                          placeholder={t("confirmPassword")}
                          value={passwords.confirmPassword}
                          onChange={handleInputChange}
                          style={{
                            paddingRight: "50px",
                            fontSize: "16px",
                          }}
                        />
 
                        <button
                          type="button"
                          className="btn btn-link position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                          onClick={() =>
                            togglePasswordVisibility("confirmPassword")
                          }
                          style={{ border: "none", background: "none" }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            {showPasswords.confirmPassword ? (
                              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                            ) : (
                              <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
                            )}
                          </svg>
                        </button>
                        {errors.confirmPassword && (
                          <div className="invalid-feedback">
                            {errors.confirmPassword}
                          </div>
                        )}
                      </div>
                    </div>

                                                             {messageError ?<div className="alert alert-danger" role="alert">
  {messageError}
</div> : null}

                    {/* Reset Password Button */}
                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        style={{
                          backgroundColor: "#4A90E2",
                          borderColor: "#4A90E2",
                          fontSize: "16px",
                          fontWeight: "500",
                        }}
                      >
                        {t("Reset Password")}
                      </button>
                    </div>
                  </form>


                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bootstrap CSS */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
          rel="stylesheet"
        />

        <style jsx>{`
          .form-control:focus {
            box-shadow: 0 0 0 0.2rem rgba(74, 144, 226, 0.25);
            border-color: #4a90e2;
          }

          .btn-primary:hover {
            background-color: #3a7bc8 !important;
            border-color: #3a7bc8 !important;
          }

          .btn-primary:focus {
            box-shadow: 0 0 0 0.2rem rgba(74, 144, 226, 0.25);
          }

          @media (max-width: 576px) {
            .card-body {
              padding: 1.5rem !important;
            }
          }
        `}</style>
      </div>
    </>
  );
}
