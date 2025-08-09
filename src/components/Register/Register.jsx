import React, { useState } from 'react'
import styles from './Register.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"
import { t } from 'i18next'
import { useTranslation } from 'react-i18next'


export default function Register() {

    const { t } = useTranslation();
  

    const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    address1: '',
    address2: '',
    address3: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Register attempt:', formData);
  };

  
  return (
    <>
  
    <div className="min-vh-100">
      <div className="row g-0 min-vh-100">
        {/* Left Side - Register Form */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light">
          <div className="w-100" style={{ maxWidth: '450px', padding: '2rem' }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-2">{t("register")}</h2>
              <p className="text-muted">{t("registerSubtitle")}</p>
            </div>

            <div>
              {/* Email Input */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label text-muted small">
                 {t("emailll")}
                </label>
                <input
                  type="email"
                  className="form-control border-0 border-bottom border-2"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none',
                    paddingBottom: '8px'
                  }}
                />
              </div>

              {/* Name Row */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="firstName" className="form-label text-muted small">
                    {t("firstName")}
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 border-bottom border-2"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    style={{ 
                      backgroundColor: 'transparent',
                      borderRadius: '0',
                      boxShadow: 'none',
                      paddingBottom: '8px'
                    }}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="lastName" className="form-label text-muted small">
                    {t("lastName")}
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 border-bottom border-2"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    style={{ 
                      backgroundColor: 'transparent',
                      borderRadius: '0',
                      boxShadow: 'none',
                      paddingBottom: '8px'
                    }}
                  />
                </div>
              </div>

              {/* Password Row */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="password" className="form-label text-muted small">
                    {t("password")}
                  </label>
                  <div className="position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control border-0 border-bottom border-2"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      style={{ 
                        backgroundColor: 'transparent',
                        borderRadius: '0',
                        boxShadow: 'none',
                        paddingBottom: '8px'
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted p-0"
                      style={{ border: 'none', background: 'none' }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>
                <div className="col-md-6">
                  <label htmlFor="confirmPassword" className="form-label text-muted small">
                    {t("confirmPassword")}
                  </label>
                  <div className="position-relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      className="form-control border-0 border-bottom border-2"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      style={{ 
                        backgroundColor: 'transparent',
                        borderRadius: '0',
                        boxShadow: 'none',
                        paddingBottom: '8px'
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted p-0"
                      style={{ border: 'none', background: 'none' }}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div className="mb-3">
                <label htmlFor="phoneNumber" className="form-label text-muted small">
                  {t("phoneNumberrr")}
                </label>
                <input
                  type="tel"
                  className="form-control border-0 border-bottom border-2"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none',
                    paddingBottom: '8px'
                  }}
                />
              </div>

              {/* Address Fields */}
              <div className="mb-3">
                <label htmlFor="address1" className="form-label text-muted small">
                  {t("address11")}
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom border-2"
                  id="address1"
                  name="address1"
                  value={formData.address1}
                  onChange={handleInputChange}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none',
                    paddingBottom: '8px'
                  }}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="address2" className="form-label text-muted small">
                  {t("address2")}
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom border-2"
                  id="address2"
                  name="address2"
                  value={formData.address2}
                  onChange={handleInputChange}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none',
                    paddingBottom: '8px'
                  }}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="address3" className="form-label text-muted small">
                  {t("address3")}
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom border-2"
                  id="address3"
                  name="address3"
                  value={formData.address3}
                  onChange={handleInputChange}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none',
                    paddingBottom: '8px'
                  }}
                />
              </div>

              {/* Register Button */}
              <button
                onClick={handleSubmit}
                className="btn btn-dark btn-lg w-100 mb-4"
                style={{ borderRadius: '25px' }}
              >
                {t("registerButton")}
              </button>

              {/* Login Link */}
               <div className="orand colorGray  d-flex justify-content-center align-items-center">
          <p>{t("orText")}</p>
        </div>
              <div className="text-center">
                <span className="text-muted">{t("alreadyHaveAccount")} </span>
                <Link to="login">
                <button className="btn btn-link text-dark text-decoration-none fw-bold p-0">
                  {t("login")}
                </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Brand/Logo */}
        <div className="col-lg-6  d-flex align-items-center justify-content-center" 
             >
                <img src={frame}   alt="" />
       
          
          {/* Decorative circles */}
         
        </div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        @media (max-width: 991.98px) {
          .col-lg-6:first-child {
            min-height: 70vh !important;
            order: 2;
          }
          .col-lg-6:last-child {
            min-height: 30vh !important;
            order: 1;
          }
        }
        
        @media (max-width: 767.98px) {
          .row.mb-3 .col-md-6 {
            margin-bottom: 1rem;
          }
          .col-lg-6:last-child > div > div:first-child > div {
            width: 80px !important;
            height: 80px !important;
          }
          .col-lg-6:last-child > div > div:first-child > div span {
            font-size: 2.5rem !important;
          }
          .col-lg-6:last-child .text-start h5 {
            font-size: 1rem !important;
          }
        }
        
        @media (max-width: 575.98px) {
          .col-lg-6:last-child {
            min-height: 25vh !important;
          }
        }
        
        .form-control:focus {
          border-color: #007bff !important;
          box-shadow: none !important;
        }
        
        .position-relative .btn-link:focus {
          box-shadow: none !important;
        }
      `}</style>
    </div>      
    </>
  )
}
