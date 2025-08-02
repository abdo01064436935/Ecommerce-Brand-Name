import React from 'react'
import styles from './RelatedProduct.module.css'
import {  FaHeart } from 'react-icons/fa'
import { AiFillShopping } from 'react-icons/ai'
import frame from "./../../assets/Frame 1000004228.png"
import { BsPinAngleFill } from 'react-icons/bs'


export default function RelatedProduct() {
  return (
    <>
        <h2 className="p-5"><span><i className="fs-4 "><BsPinAngleFill /></i></span> Related Products </h2>
      
      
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
                                      <i className="fs-5">  <FaHeart /></i>
      
                                  </div>
                              </div>
                              <p className="text-center py-2  m-0">Product Name</p>
                            <p  className="text-center ">450 LE</p>
                              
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
                              <p className="text-center py-2  m-0">Product Name</p>
                            <p  className="text-center ">450 LE</p>
                              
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
                              <p className="text-center py-2  m-0">Product Name</p>
                            <p  className="text-center ">450 LE</p>
                              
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
                              <p className="text-center py-2  m-0">Product Name</p>
                            <p  className="text-center ">450 LE</p>
                              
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
                              <p className="text-center py-2  m-0">Product Name</p>
                            <p  className="text-center ">450 LE</p>
                              
                          </div>
                      </div>
                  </div>
              </div> 
      
    </>
  )
}
