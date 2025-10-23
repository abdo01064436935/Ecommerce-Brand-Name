import React, { useEffect } from 'react'
import styles from './Category.module.css'
import victorsvg from "./../../assets/Vector.svg"
import frame from "./../../assets/Frame 1000004228.png"
import { AiFillShopping } from 'react-icons/ai'
import { FaHeart } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import axios from 'axios'


export default function Category() {

      const { t } = useTranslation();


      async function getAllCategory() {
        return await axios.get("/api/Categories/GetAllCategories").then((res) => {
          console.log(res);
        }).catch((err) => {
          console.log(err);
        })
        
      }

      useEffect(() => {
        getAllCategory()
      }, [])
      
    
  return (
    <>
         <h2 className="p-5"><span><i className="fs-4 ">
      <img src={victorsvg} alt="" />
      </i></span> {t("categories")}</h2>


        <div className="container">
            <div className="row">
                <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <img
                            className="w-100 h-100 rounded-3"
                            src={frame}
                            alt=""
                            
                            />
                            <div className="popicon position-absolute ">
                                 <i className="fs-5 "><AiFillShopping   /></i>
                                <i className="fs-5">  <FaHeart /></i>

                            </div>
                        </div>
                        <p className="text-center py-2  m-0">{t("productName")}</p>
                      <p  className="text-center ">{t("price")}{t("currency")}</p>
                        
                    </div>
                </div>
                     <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <img
                            className="w-100 h-100 rounded-3"
                            src={frame}
                            alt=""
                            
                            />
                            <div className="popicon position-absolute ">
                                 <i className="fs-5 "><AiFillShopping   /></i>
                                <i className="fs-5">  <FaHeart /></i>

                            </div>
                        </div>
                        <p className="text-center py-2  m-0">{t("productName")}</p>
                      <p  className="text-center ">{t("price")}{t("currency")}</p>
                        
                    </div>
                </div>
                     <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <img
                            className="w-100 h-100 rounded-3"
                            src={frame}
                            alt=""
                            
                            />
                            <div className="popicon position-absolute ">
                                 <i className="fs-5 "><AiFillShopping   /></i>
                                <i className="fs-5">  <FaHeart /></i>

                            </div>
                        </div>
                        <p className="text-center py-2  m-0">{t("productName")}</p>
                      <p  className="text-center ">{t("price")}{t("currency")}</p>
                        
                    </div>
                </div>
                     <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <img
                            className="w-100 h-100 rounded-3"
                            src={frame}
                            alt=""
                            
                            />
                            <div className="popicon position-absolute ">
                                 <i className="fs-5 "><AiFillShopping   /></i>
                                <i className="fs-5">  <FaHeart /></i>

                            </div>
                        </div>
                        <p className="text-center py-2  m-0">{t("productName")}</p>
                      <p  className="text-center ">{t("price")}{t("currency")}</p>
                        
                    </div>
                </div>
                     <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <img
                            className="w-100 h-100 rounded-3"
                            src={frame}
                            alt=""
                            
                            />
                            <div className="popicon position-absolute ">
                                 <i className="fs-5 "><AiFillShopping   /></i>
                                <i className="fs-5">  <FaHeart /></i>

                            </div>
                        </div>
                        <p className="text-center py-2  m-0">{t("productName")}</p>
                      <p  className="text-center ">{t("price")}{t("currency")}</p>
                        
                    </div>
                </div>
            </div>
        </div>
      
    </>
  )
}
