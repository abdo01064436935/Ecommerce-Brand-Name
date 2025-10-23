import React, { useEffect, useRef, useState } from "react";
import styles from "./VerificationCode.module.css";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function VerificationCode() {
  const { t } = useTranslation();
  const location = useLocation();
  let navigate = useNavigate();

  let Email = location.state?.email || "";
 
  

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(56);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    // Focus first input on component mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleInputChange = (index, value) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (code[index] === "" && index > 0) {
        // If current input is empty, focus previous input
        inputRefs.current[index - 1].focus();
      } else {
        // Clear current input
        const newCode = [...code];
        newCode[index] = "";
        setCode(newCode);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1].focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    const newCode = [...code];

    for (let i = 0; i < pasteData.length && i < 6; i++) {
      newCode[i] = pasteData[i];
    }

    setCode(newCode);

    // Focus the next empty input or the last input
    const nextEmptyIndex = newCode.findIndex((digit) => digit === "");
    const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : 5;
    inputRefs.current[focusIndex].focus();
  };

  const handleVerify = () => {
    const verificationCode = code.join("");
    if (verificationCode.length === 6) {
      console.log("Verifying code:", verificationCode);
      // Handle verification logic here

      let data = {
        email: Email,
        Code: verificationCode,
      };
       console.log(data);
      verfyResetCode(data);
      
     
    }
  };

  const handleResend = () => {
    console.log("Resending verification code");
    setCountdown(56);
    setCanResend(false);
    setCode(["", "", "", "", "", ""]);
    inputRefs.current[0].focus();
  };

  async function verfyResetCode(data) {
    return await axios
      .post("/api/Auth/verify-reset-code", data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res);
        navigate("/newPassword" , { state: { email: Email } });
      })
      .catch((err) => {
        console.log(err.response.data.message);
        setErrorMessage(err.response.data.message);
      });
  }

  const isCodeComplete = code.every((digit) => digit !== "");
  return (
    <>
      <div className="min-h-screen bg-light d-flex align-items-center justify-content-center p-3">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4">
              <div className="text-center mb-5">
                {/* Logo */}
                <div className="mb-4">
                  <svg
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M40 5C60.4345 5 77 21.5655 77 42C77 62.4345 60.4345 79 40 79C25.6406 79 13.5625 71.3281 7.5 59.6875L20.9375 52.5C24.0625 58.4375 31.4375 62.5 40 62.5C50.7031 62.5 59.5 53.7031 59.5 43H45.5625C42.4375 48.9375 36.1875 52.5 29 52.5C18.2969 52.5 9.5 43.7031 9.5 33C9.5 22.2969 18.2969 13.5 29 13.5C36.1875 13.5 42.4375 17.0625 45.5625 23H77C77 21.5655 60.4345 5 40 5Z"
                      fill="#5a5a5a"
                    />
                  </svg>
                </div>

                {/* Description */}
                <p
                  className="text-dark mb-4"
                  style={{
                    fontSize: "1.1rem",
                    lineHeight: "1.6",
                    fontWeight: "400",
                  }}
                >
                  {t(
                    " Please enter the verification code we just sent on your email address"
                  )}
                </p>
              </div>

              {/* Verification Code Inputs */}
              <div className="d-flex justify-content-center gap-2 mb-4">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength="1"
                    value={digit}
                    onChange={(e) =>
                      handleInputChange(
                        index,
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="text-center"
                    style={{
                      width: "45px",
                      height: "45px",
                      border: "2px solid #e9ecef",
                      borderRadius: "8px",
                      fontSize: "18px",
                      fontWeight: "600",
                      backgroundColor: "white",
                      transition: "all 0.3s ease",
                      outline: "none",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4a90e2";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(74, 144, 226, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#e9ecef";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                ))}
              </div>
              {errorMessage ? <div className="alert alert-danger text-center">{errorMessage}</div> : null}

              {/* Verify Button */}
              <button
                type="button"
                onClick={handleVerify}
                disabled={!isCodeComplete}
                className={`btn w-100 py-3 ${
                  isCodeComplete ? "btn-primary" : ""
                }`}
                style={{
                  backgroundColor: isCodeComplete ? "#4a90e2" : "#e9ecef",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: isCodeComplete ? "white" : "#6c757d",
                  cursor: isCodeComplete ? "pointer" : "not-allowed",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  if (isCodeComplete) {
                    e.target.style.backgroundColor = "#357abd";
                    e.target.style.transform = "translateY(-1px)";
                  }
                }}
                onMouseOut={(e) => {
                  if (isCodeComplete) {
                    e.target.style.backgroundColor = "#4a90e2";
                    e.target.style.transform = "translateY(0)";
                  }
                }}
              >
                {t("Verify")}
              </button>

              {/* OR Divider and Resend Section */}
              <div className="text-center mt-4">
                {/* OR Divider */}
                <div className="d-flex align-items-center mb-4">
                  <hr
                    className="flex-grow-1"
                    style={{ borderColor: "#e9ecef", opacity: 0.5 }}
                  />
                  <span
                    className="px-3 text-muted"
                    style={{ fontSize: "14px", fontWeight: "400" }}
                  >
                    {t("OR")}
                  </span>
                  <hr
                    className="flex-grow-1"
                    style={{ borderColor: "#e9ecef", opacity: 0.5 }}
                  />
                </div>

                {/* Resend Code Section */}
                <div className="mb-4">
                  <span className="text-muted" style={{ fontSize: "14px" }}>
                    {t("Didn't receive the code?")}
                  </span>
                  {canResend ? (
                    <button
                      onClick={handleResend}
                      className="btn btn-link p-0 ms-1"
                      style={{
                        fontSize: "14px",
                        color: "#4a90e2",
                        textDecoration: "none",
                        border: "none",
                        background: "none",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.textDecoration = "underline")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.textDecoration = "none")
                      }
                    >
                      {t("Resend")}
                    </button>
                  ) : (
                    <span
                      className="ms-1"
                      style={{ fontSize: "14px", color: "#6c757d" }}
                    >
                      {t("Resend")} ({countdown}s)
                    </span>
                  )}
                </div>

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

        {/* Custom responsive styles */}
        <style jsx>{`
          @media (max-width: 576px) {
            .container {
              padding: 0 15px;
            }

            .gap-2 > * {
              width: 40px !important;
              height: 40px !important;
              font-size: 16px !important;
            }
          }

          @media (max-width: 400px) {
            .gap-2 > * {
              width: 35px !important;
              height: 35px !important;
              font-size: 14px !important;
            }

            .gap-2 {
              gap: 0.25rem !important;
            }
          }

          @media (max-height: 700px) {
            .min-h-screen {
              padding: 20px 0;
              min-height: auto;
            }
          }

          /* Enhanced focus styles */
          input:focus {
            border-color: #4a90e2 !important;
            box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1) !important;
          }

          /* Button hover animation */
          .btn:not(:disabled):hover {
            box-shadow: 0 4px 12px rgba(74, 144, 226, 0.4);
          }

          /* Ensure consistent spacing on all devices */
          .gap-2 {
            gap: 0.5rem;
          }
        `}</style>
      </div>
    </>
  );
}
