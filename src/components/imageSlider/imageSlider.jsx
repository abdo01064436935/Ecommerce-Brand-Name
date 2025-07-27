import React from 'react'
import styles from './ImageSlider.module.css'
import frame from "./../../assets/Frame 1000004228.png"


export default function ImageSlider() {
  return (
    <>
         <div className="row maincolor1 maincolorFont d-flex my-5  p-5  ">
          <div className=" col-md-3 py-5   maincolor1">
            <div className="con ">
              <h1>recently arrived</h1>
              <h3>Lorem ipsum dolor sit amet consectetur. </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur. Amet lectus adipiscing
                malesuada. consectetur ullamcorper iaculis vivamus maecenas
              </p>
            </div>
          </div>

          <div className="col-md-3 slidehome">
            {/* <ImageSlider/> */}

            <div className="bigDiv w-100 bg-white h-100 ">
             <img src={frame} className="w-100" alt="" />

            </div>
          </div>

            <div className="col-md-3 slidehome">
            {/* <ImageSlider/> */}

            <div className="bigDiv w-100 bg-white h-100 ">
               <img src={frame} className="w-100" alt="" />

            
              
              


            </div>
          </div>
          
            <div className="col-md-3 slidehome">
            {/* <ImageSlider/> */}

            <div className="bigDiv w-100 bg-white h-100 ">
            <img src={frame} className="w-100" alt="" />
              
              


            </div>
          
          
          
         
    

            
         
        </div>
      </div>
      
    </>
  )
}
