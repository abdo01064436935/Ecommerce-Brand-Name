import React from 'react'
import styles from './Offers.module.css'
import { MdOutlineLocalOffer } from 'react-icons/md'
import { AiFillShopping } from 'react-icons/ai'
import { FaHeart } from 'react-icons/fa'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next'


export default function Offers() {

          const { t } = useTranslation();
    


  return (
    <>
           <h2 className="p-5"><span><i className="fs-4 "><MdOutlineLocalOffer /></i></span>{t("offersTitle")}</h2>
      
      
              <div className="container">
                  <div className="row">
                      <div className="col-md-3">
                          <div className="">
                              <div className="popularimg position-relative  ">
                                  <img
                                  className="w-100 h-100 rounded-3"
                                  src={frame}
                                  alt=""
                                  
                                  />
                                  <div className="popicon position-absolute ">
                                       <i className="fs-5 "><AiFillShopping   /></i>
                                      <i className="fs-5">  <FaHeart/></i>
      
                                  </div>
                              </div>
                              <p className="text-center py-2  m-0">{t("productNameee")}</p>
                            <p  className="text-center ">{t("priceee")} {t("currencyyy")}</p>
                              
                          </div>
                      </div>
                           <div className="col-md-3">
                          <div className="">
                              <div className="popularimg position-relative  ">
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
                              <p className="text-center py-2  m-0">{t("productNameee")}</p>
                            <p  className="text-center ">{t("priceee")} {t("currencyyy")}</p>
                              
                          </div>
                      </div>
                           <div className="col-md-3">
                          <div className="">
                              <div className="popularimg position-relative  ">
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
                              <p className="text-center py-2  m-0">{t("productNameee")}</p>
                            <p  className="text-center ">{t("priceee")} {t("currencyyy")}</p>
                              
                          </div>
                      </div>
                           <div className="col-md-3">
                          <div className="">
                              <div className="popularimg position-relative  ">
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
                              <p className="text-center py-2  m-0">{t("productNameee")}</p>
                            <p  className="text-center ">{t("priceee")} {t("currencyyy")}</p>
                              
                          </div>
                      </div>
                           <div className="col-md-3">
                          <div className="">
                              <div className="popularimg position-relative  ">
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
                              <p className="text-center py-2  m-0">{t("productNameee")}</p>
                            <p  className="text-center ">{t("priceee")} {t("currencyyy")}</p>
                              
                          </div>
                      </div>
                  </div>
              </div>
      
    </>
  )
}
