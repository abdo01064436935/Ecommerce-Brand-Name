import React, { useContext, useState } from 'react'
import styles from './Login.module.css'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom'
import { t } from 'i18next'
import { useFormik } from 'formik'
import axios from 'axios'
import { TokenContext } from '../../../Context/TokenContext';


export default function Login() {

  let {token, setToken} = useContext(TokenContext);

    const { t } = useTranslation();



 const [useMessage, setuseMessage] = useState(null)
   const [errorMessage, setErrorMessage] = useState(null)
   const [isLoading, setIsLoading] = useState(false)
   const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

     function validate(values) {
        const errors = {};
        if(!values.email){
            errors.email = "Email Required";
        }else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
     errors.email = 'Invalid email address';
   }if(!values.password){
            errors.password = "Password Required";
   }else if (!/^[A-Z][a-z0-9]{3,8}$/i.test(values.password)) {
     errors.password = 'Invalid password';
        
       }


     return errors;
      }
      

        const formik = useFormik({
            initialValues: {
              email: '',
              password: '',
            },
            validate,
            onSubmit: (values) => {
              loginForm(values);
            },
          });

            async function loginForm(values) {
    setIsLoading(true);
      return await axios.post("/api/Auth/login", values ,{
        headers: {
          "Content-Type": "application/json",
        }
      }).then((res) => {
        console.log(res.data.data.token);
        localStorage.setItem("userToken", res.data.data.token);
        setToken(res.data.data.token);
        setuseMessage(res.data);
        
        setIsLoading(false);
        navigate("/" , {
         state: {
           token: res.data.data.token
         }
        });
        
        
      }).catch((err) => {
        console.log(err);
        setErrorMessage(err.response.data.message);
        setIsLoading(false);
      })
      
    }
  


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
            {useMessage ? <div className="alert alert-success" role="alert">
                {useMessage}
  
</div> : null}
{errorMessage ?<div className="alert alert-danger" role="alert">
  {errorMessage}
</div> : null}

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

                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={{ 
                    backgroundColor: 'transparent',
                    borderRadius: '0',
                    boxShadow: 'none'
                  }}
                />
                { formik.touched.email && formik.errors.email ?  <div className="alert alert-danger" role="alert">
  {formik.errors.email }
</div> : null}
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
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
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
                {formik.touched.password && formik.errors.password ?  <div className="alert alert-danger" role="alert">
  {formik.errors.password}
</div> : null}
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
              {isLoading ?   <button
              type='submit'
                onClick={formik.handleSubmit}
                className="btn btn-dark btn-lg w-100 mb-4"
                style={{ borderRadius: '25px' }}
              >
                <i className="fa fa-spinner fa-spin"></i>
              </button> : <button
              type='submit'
              disabled={!(formik.isValid) && (formik.dirty)}
                onClick={formik.handleSubmit}
                className="btn btn-dark btn-lg w-100 mb-4"
                style={{ borderRadius: '25px' }}
              >
                {t("loginButton")}
              </button>}
              
              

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
