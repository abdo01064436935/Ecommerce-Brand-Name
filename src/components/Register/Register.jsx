import React from 'react'
import styles from './Register.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"


export default function Register() {
  return (
    <>
  <div className="">
            <div className="row w-100">
          
              <div className="col-md-6 p-5">
                <div className="w-100 d-flex flex-column justify-content-between  align-items-center">
                  <h1>Register</h1>
                  <p>Let’s Create account for Shopping easily</p>
    <form>
      <div className="mb-3">
        <label htmlFor="exampleInputEmail1" className="form-label">E-mail</label>
        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
      </div>
      <div className="mb-3 ">
        <label htmlFor="exampleInputPhoneNumber" className="form-label">Phone Number</label>
        <input type="number" className="form-control " id="exampleInputPhoneNumber" />
      </div>
      <div className="d-flex justify-content-between py-3 ">
<div className="row g-3  ">
  <div className="col-auto">
    <label htmlFor="inputPassword" className="col-form-label">Password</label>
  </div>
  <div className="col-auto w-100">
    <input type="password" id="inputPassword" className="form-control" aria-describedby="inputPassword" />
  </div>
</div>
<div className="row g-3 ">
  <div className="col-auto">
    <label htmlFor="inputConfirmPassword" className="col-form-label">Confirm Password  </label>
  </div>
  <div className="col-auto">
    <input type="password" id="inputConfirmPassword" className="form-control" aria-describedby="inputConfirmPassword" />
  </div>
</div>
      </div>


       <div className="mb-3 ">
        <label htmlFor="exampleInputAddress1" className="form-label">Address 1</label>
        <input type="text" className="form-control " id="exampleInputAddress1" />
      </div>
       <div className="mb-3 ">
        <label htmlFor="exampleInputAddress2" className="form-label">Address 2</label>
        <input type="text" className="form-control " id="exampleInputAddress2" />
      </div>
       <div className="mb-3 ">
        <label htmlFor="exampleInputAddress3" className="form-label">Address 3</label>
        <input type="text" className="form-control " id="exampleInputAddress3" />
      </div>
    
      <button type="submit" className="btnShop w-100 rounded-4 my-4 ">Register</button>
    </form>
    
    <div className="orand colorGray  d-flex justify-content-center align-items-center">
      <p>OR</p>
    </div>
    <div>
      <p className="colorGray">Already have an account?  <Link to="login">Login</Link></p>
    </div>
    
    
    
                  
                   </div>
              </div>
                  <div className="col-md-6">
                <img
                src={frame}
                alt=""
                />
    
              </div>
            </div>
          
          </div>      
    </>
  )
}
