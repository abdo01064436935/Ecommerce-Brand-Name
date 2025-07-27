import React from 'react'
import styles from './Login.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"


export default function Login() {
  return (
    <>
           {/* <div className=" ">
        <div className="row ">
          <div className="col-md-6 ">
            <img
            src={frame}
            alt=""
            />

          </div>
          <div className="col-md-6 d-flex  justify-content-between  align-items-center">
            <div className="w-100 d-flex flex-column justify-content-between  align-items-center">
              <h1>Login</h1>
              <p>Login to stay connected</p>
<form>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3 ">
    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" className="form-control " id="exampleInputPassword1" />
  </div>
  <div className="d-flex justify-content-between align-items-center">
    <div className=" form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1" />
    <label className="form-check-label pSize" htmlFor="exampleCheck1">Remember me ?</label>
  </div>
  <div>
   <Link to="login/forgetPassword" className="pSize"> forget password ?</Link>
  </div>
  </div>
  <button type="submit" className="btnShop w-100 rounded-4 my-4 ">Login</button>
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
      
      </div> */}


      
      
    </>
  )
}
