import styles from './ConfirmEmail.module.css'
import React, { useState, useRef, useEffect } from 'react';
import frame from "./../../assets/Frame 1000004228.png"
import axios from 'axios';
import { useFormik } from 'formik';
import { useLocation, useNavigate } from 'react-router-dom';



export default function ConfirmEmail() {
  const [messagError, setmessagError] = useState(null)
  const navigator = useNavigate();


  const location = useLocation();
      let Email = location.state?.email || ""; // استقبال الإيميل من الـ state

    
      
      
      
     
      



    const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);


  

  


  const handleInputChange = (index, value) => {
    if (value.length > 1) return; // Prevent multiple characters
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  const handleVerify = () => {
     const verificationCode = code.join('');
     
      
   
    
    if (verificationCode.length === 6) {
      console.log('Verification code:', verificationCode);
          let confirmData = {
    email : Email,
    code : verificationCode,
  }

  
  console.log(confirmData);
      
      confirmEmail(confirmData)
      // Add your verification logic here
    }
  };

  const handleResend = () => {
    console.log('Resending verification code...');
    // Add your resend logic here
    setCode(['', '', '', '', '', '']); // Clear the inputs
    inputRefs.current[0]?.focus(); // Focus first input
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  let resend = {
    email : Email
  }
  console.log(resend);
  


  

  async function confirmEmail(confirmData) {
return await axios.post("/api/Auth/confirm-email", confirmData ,{ headers: { "Content-Type": "application/json" } }).then((res) => {
  console.log(res);
  navigator('/login');
  
  
}).catch((err) => {
  console.log(err);
  setmessagError(err.response.data.message);
  
})
    
  }

  async function resendverification(resend){
    return await axios.post("/api/Auth/resend-verification", resend ).then((res) => {
      console.log(res);
      
    }).catch((err) => {
      console.log(err);
      
    })
  }
  

  





  return (
    <>
            <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{backgroundColor: '#f8f9fa'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="card shadow-sm border-0 rounded-3">
              <div className="card-body p-4 p-sm-5 text-center">
                {/* Logo */}
                <div className="mb-4">
                  <div 
                    className="mx-auto mb-4" 
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#6c757d',
                      borderRadius: '50%',
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    
                    <div 
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <div 
                        style={{
                          width: '35px',
                          height: '35px',
                          backgroundColor: '#6c757d',
                          borderRadius: '50% 0 50% 50%',
                          transform: 'rotate(45deg)'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h4 className="mb-3 text-dark fw-normal">
                  Please enter the verification code we<br />
                  just sent on your email address
                </h4>
                {messagError ? <div className="alert alert-danger">{messagError}</div> : null}

                {/* Code Input Fields */}
                <div className="row justify-content-center mb-4">
                  <div className="col-12" style={{maxWidth: '300px'}}>
                    <div className="d-flex justify-content-between gap-2">
                      {code.map((digit, index) => (
                        <input
                          key={index}
                          ref={el => inputRefs.current[index] = el}
                          type="text"
                          className="form-control text-center border-2 rounded-3"
                          style={{
                            width: '45px',
                            height: '45px',
                            fontSize: '18px',
                            fontWeight: '500',
                            borderColor: '#e9ecef'
                          }}
                          value={digit}
                          onChange={(e) => handleInputChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          maxLength="1"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verify Button */}
                <div className="mb-3">
                  <button 
                    className="btn btn-primary w-100 py-3 rounded-3 fw-medium"
                    style={{
                      backgroundColor: '#007bff',
                      borderColor: '#007bff',
                      fontSize: '16px'
                    }}
                    onClick={() =>handleVerify()}
                    
                    disabled={code.join('').length !== 6}
                  >
                    Verify
                  </button>
                </div>

                {/* Divider */}
                <div className="d-flex align-items-center mb-3">
                  <hr className="flex-grow-1" style={{borderColor: '#dee2e6'}} />
                  <span className="px-3 text-muted small">OR</span>
                  <hr className="flex-grow-1" style={{borderColor: '#dee2e6'}} />
                </div>

                {/* Resend Link */}
                <div className="text-muted">
                  <span>Don't Received Code? </span>
                  <button 
                    className="btn btn-link p-0 text-decoration-none fw-medium"
                    style={{color: '#007bff', fontSize: 'inherit'}}
                    onClick={ () =>resendverification(resend)}
                  >
                    Resend
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bootstrap CSS */}
      <style jsx>{`
        @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css');
        
        .form-control:focus {
          border-color: #007bff !important;
          box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25) !important;
        }
        
        .btn-primary:disabled {
          opacity: 0.6;
        }
        
        .card {
          border: none !important;
        }
        
        @media (max-width: 576px) {
          .card-body {
            padding: 2rem 1.5rem !important;
          }
          
          h4 {
            font-size: 1.1rem !important;
            line-height: 1.4 !important;
          }
          
          .d-flex.gap-2 {
            gap: 0.5rem !important;
          }
          
          .form-control {
            width: 40px !important;
            height: 40px !important;
            font-size: 16px !important;
          }
        }
        
        @media (max-width: 400px) {
          .form-control {
            width: 35px !important;
            height: 35px !important;
            font-size: 14px !important;
          }
        }
      `}</style>
    </div>
      
    </>
  )
}
