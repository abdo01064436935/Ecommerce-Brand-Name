import Image from 'next/image'
import React from 'react'
import { FaHandHoldingHeart, FaHeart } from 'react-icons/fa'
import { frame } from "@/app/Assets/Images"
import { victorsvg } from "@/app/Assets/Images"          

import { AiFillShopping } from 'react-icons/ai'

export default function CategoryComponent() {
  return (
    <>
     <h2 className="p-5"><span><i className="fs-4 ">
      <Image src={victorsvg} alt="" />
      </i></span> Categories</h2>


        <div className="container">
            <div className="row">
                <div className="col-md-3">
                    <div className="">
                        <div className="popularImage position-relative  ">
                            <Image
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
                        <div className="popularImage position-relative  ">
                            <Image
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
                        <div className="popularImage position-relative  ">
                            <Image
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
                        <div className="popularImage position-relative  ">
                            <Image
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
                        <div className="popularImage position-relative  ">
                            <Image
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
