import React from 'react'
import styles from './Login.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next';


export default function Login() {

    const { t } = useTranslation();
  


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
              <h1>{t("titleee")}</h1>
              <p>{t("subtitleeee")}</p>
<form>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">{t("emailLabell")}</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
    <div id="emailHelp" className="form-text">{t("emailHelp")}</div>
  </div>
  <div className="mb-3 ">
    <label htmlFor="exampleInputPassword1" className="form-label">{t("passwordLabel")}</label>
    <input type="password" className="form-control " id="exampleInputPassword1" />
  </div>
  <div className="d-flex justify-content-between align-items-center">
    <div className=" form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1" />
    <label className="form-check-label pSize" htmlFor="exampleCheck1">{t("rememberMe")}</label>
  </div>
  <div>
   <Link to="login/forgetPassword" className="pSize">{t("forgetPassword")}</Link>
  </div>
  </div>
  <button type="submit" className="btnShop w-100 rounded-4 my-4 ">{t("loginButton")}</button>
</form>

<div className="orand colorGray  d-flex justify-content-center align-items-center">
  <p>{t("orTextt")}</p>
</div>
<div>
  <p className="colorGray">{t("noAccount")}<Link to="register">{t("register")}</Link></p>
</div>



              
               </div>
          </div>
        </div>
      
      </div>


      
      
    </>
  )
}
