import React from 'react'
import styles from './ForgetPassword.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"

export default function ForgetPassword() {
  return (
    <>
              <div className=" ">
                <div className="row ">
                  <div className="col-md-6 ">
                    <img
                    src={frame}
                    alt=""
                    />
        
                  </div>
                  <div className="col-md-6 d-flex  justify-content-between  align-items-center">
                    <div className="w-100 d-flex flex-column justify-content-between  align-items-center">
                      <h1>Forget Password</h1>
                      <p>Use the form to recover it</p>
        <form>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />          </div>
          <div className="mb-3 ">
            <label htmlFor="exampleInputPassword1" className="form-label">New Password</label>
            <input type="password" className="form-control " id="exampleInputPassword1" />
          </div>
          <div className="mb-3 ">
            <label htmlFor="exampleInputPassword1" className="form-label">Re-type new Password</label>
            <input type="password" className="form-control " id="exampleInputPassword1" />
          </div>
          
          <button type="submit" className="btnShop w-100 rounded-4 my-4 ">Recover Password</button>
        </form>
        
        <div className="orand colorGray  d-flex justify-content-center align-items-center">
          <p>OR</p>
        </div>
        <div>
          <p className="colorGray">Don't have an account? <Link to="register">Register</Link></p>
        </div>
        
        
        
                      
                       </div>
                  </div>
                </div>
              
              </div>
      
    </>
  )
}
