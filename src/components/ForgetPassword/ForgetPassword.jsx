import React from 'react'
import styles from './ForgetPassword.module.css'
import { Link } from 'react-router-dom'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next';

export default function ForgetPassword() {

        const { t } = useTranslation();
  


  return (
    <>
             
                <div className="row ">
                  <div className="col-md-6 ">
                    <img
                    src={frame}
                    alt=""
                    />
        
                  </div>
                  <div className="col-md-6 d-flex  justify-content-between  align-items-center">
                    <div className="w-100 d-flex flex-column justify-content-between  align-items-center">
                      <h1>{t("title")}</h1>
                      <p>{t("subtitlee")}</p>
        <form>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">{t("emailLabel")}</label>
            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />          </div>
          <div className="mb-3 ">
            <label htmlFor="exampleInputPassword1" className="form-label">{t("newPasswordLabel")}</label>
            <input type="password" className="form-control " id="exampleInputPassword1" />
          </div>
          <div className="mb-3 ">
            <label htmlFor="exampleInputPassword1" className="form-label">{t("retypePasswordLabel")}</label>
            <input type="password" className="form-control " id="exampleInputPassword1" />
          </div>
          
          <button type="submit" className="btnShop w-100 rounded-4 my-4 ">{t("recoverButton")}</button>
        </form>
        
        <div className="orand colorGray  d-flex justify-content-center align-items-center">
          <p>{t("orText")}</p>
        </div>
        <div>
          <p className="colorGray">{t("noAccountText")} <Link to="register">{t("registerLink")}</Link></p>
        </div>
        
        
        
                      
                       </div>
                  </div>
                </div>
              
            
      
    </>
  )
}
