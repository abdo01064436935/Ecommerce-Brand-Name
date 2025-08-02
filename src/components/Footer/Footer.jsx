import React from 'react'
import styles from './Footer.module.css'
import lodo from "./../../assets/Vector.jpg"

export default function Footer() {
  return (
    <>
          <div className="">
        <div className="row maincolor1 py-4">
            <div className="col-md-4 d-flex justify-content-center align-items-center">
                <p className="pSize">copyrights for BRAND NAME  2024.  powered by Eagles</p>
            </div>
            <div className="col-md-6 d-flex justify-content-between ">
                <p className="pSizetitle">Terms & Conditions</p>
                <div >
                    <p className="pSizetitle">Navigate</p>
                  <div className="pSize">
                      <p >All Categories</p>
                    <p>All Subcategories</p>
                    <p>All products</p>
                  </div>
                </div>
                  <div >
                    <p className="pSizetitle">Services </p>
                 <div className="pSize">
                       <p>Service 1</p>
                    <p>Service 2</p>
                    <p>Service 3</p>
                    <p>Service 4</p>
                    <p>Privacy Policy</p>
                 </div>
                </div>
                <p className="pSizetitle">ABOUT US</p>
                <p className="pSizetitle">CONTACT US </p>
                <p className="pSizetitle">Privacy Policy</p>


            </div>
            <div className="col-md-2 ">
                
                  <div className="d-flex justify-content-center align-items-center flex-column">
                      <img  src={lodo} alt="" className="rounded-circle  " />
                      <h4 className="pSizetitle fs-5">BRAND NAME</h4>
                      <p className="your colorGray">YOUR SLGAN HERE</p>
                  </div>
                 
                 

            </div>

        </div>
    </div>
      
    </>
  )
}
