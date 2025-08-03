import React from 'react'
import styles from './Footer.module.css'
import lodo from "./../../assets/Vector.jpg"
import { t } from 'i18next'
import { useTranslation } from 'react-i18next';

export default function Footer() {
      const { t } = useTranslation();
  
  return (
    <>
          <div className="">
        <div className="row maincolor1 py-4">
            <div className="col-md-4 d-flex justify-content-center align-items-center">
                <p className="pSize">{t("copyright")}</p>
            </div>
            <div className="col-md-6 d-flex justify-content-between ">
                <p className="pSizetitle">{t("terms")}</p>
                <div >
                    <p className="pSizetitle">{t("navigate")}</p>
                  <div className="pSize">
                      <p >{t("categoriess")}</p>
                    <p>{t("subcategories")}</p>
                    <p>{t("products")}</p>
                  </div>
                </div>
                  <div >
                    <p className="pSizetitle">{t("services")} </p>
                 <div className="pSize">
                       <p>{t("service1")}</p>
                    <p>{t("service2")}</p>
                    <p>{t("service3")}</p>
                    <p>{t("service4")}</p>
                    <p>{t("privacy")}</p>
                 </div>
                </div>
                <p className="pSizetitle">{t("about")}</p>
                <p className="pSizetitle">{t("contact")}</p>
                <p className="pSizetitle">{t("privacy")}</p>


            </div>
            <div className="col-md-2 ">
                
                  <div className="d-flex justify-content-center align-items-center flex-column">
                      <img  src={lodo} alt="" className="rounded-circle  " />
                      <h4 className="pSizetitle fs-5">{t("brandName")}</h4>
                      <p className="your colorGray">{t("slogan")}</p>
                  </div>
                 
                 

            </div>

        </div>
    </div>
      
    </>
  )
}
