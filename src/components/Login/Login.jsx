import React, { useState } from 'react'
import styles from './Login.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next';


export default function Login() {

    const { t } = useTranslation();



      const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password, rememberMe });
  };
  


  return (
    <>
        <div className="min-vh-100">
      <div className="row g-0 min-vh-100">
        {/* Left Side - Brand/Logo */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center" 
             style={{ backgroundColor: '#6c6c6c' }}>
                 <img src={frame} className="w-100" alt="" />

        </div>

        {/* Right Side - Login Form */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light">
          <div className="w-100" style={{ maxWidth: '400px', padding: '2rem' }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-2">{t("titleee")}</h2>
              <p className="text-muted">{t("subtitleeee")}</p>
            </div>

            <div>
              {/* Email Input */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label text-muted small">
                 {t("emailLabell")}
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg border-0 border-bottom border-2"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none'
                  }}
                />
              </div>

              {/* Password Input */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label text-muted small">
                  {t("passwordLabel")}
                </label>
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control form-control-lg border-0 border-bottom border-2"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ 
                      backgroundColor: 'transparent',
                      borderRadius: '0',
                      boxShadow: 'none'
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted"
                    style={{ border: 'none', background: 'none' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {/* Remember Me and Forgot Password */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label className="form-check-label small text-muted" htmlFor="rememberMe">
                    {t("rememberMe")}
                  </label>
                </div>
               <Link to="forgetPassword">
                <button className="btn btn-link text-decoration-none small text-primary p-0">
                  {t("forgetPassword")}
                </button>
               </Link>
              </div>

              {/* Login Button */}
              <button
                onClick={handleSubmit}
                className="btn btn-dark btn-lg w-100 mb-4"
                style={{ borderRadius: '25px' }}
              >
                {t("loginButton")}
              </button>

              {/* Register Link */}
               <div className="orand colorGray  d-flex justify-content-center align-items-center">
          <p>{t("orText")}</p>
        </div>
              <div className="text-center">
                <span className="text-muted">{t("noAccount")} </span>
              <Link to="register">
                <button className="btn btn-link text-dark text-decoration-none fw-bold p-0">
                  {t("register")}
                </button>
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles for Mobile */}
      <style jsx>{`
        @media (max-width: 991.98px) {
          .col-lg-6:first-child {
            min-height: 30vh !important;
          }
          .col-lg-6:last-child {
            min-height: 70vh !important;
          }
        }
        
        @media (max-width: 575.98px) {
          .col-lg-6:first-child {
            min-height: 25vh !important;
          }
          .col-lg-6:first-child .text-start h5 {
            font-size: 1rem !important;
          }
          .col-lg-6:first-child > div > div:first-child > div {
            width: 80px !important;
            height: 80px !important;
          }
          .col-lg-6:first-child > div > div:first-child > div span {
            font-size: 2.5rem !important;
          }
        }
        
        .form-control:focus {
          border-color: #007bff !important;
          box-shadow: none !important;
        }
      `}</style>
    </div>


      
      
    </>
  )
}
