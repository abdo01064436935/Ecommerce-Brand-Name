"use client"

import Image from 'next/image';
import { logo } from '@/app/Assets/Images'            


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
              <Image
              src=""
              alt=""
              />

            </div>
          </div>

            <div className="col-md-3 slidehome">
            {/* <ImageSlider/> */}

            <div className="bigDiv w-100 bg-white h-100 ">

              <Image
              src=""
              alt=""
              />
              
              


            </div>
          </div>
          
            <div className="col-md-3 slidehome">
            {/* <ImageSlider/> */}

            <div className="bigDiv w-100 bg-white h-100 ">
              <Image
              src=""
              alt=""
              />
              
              


            </div>
          
          
          
         
    

            
         
        </div>
      </div>

    </>
  )
}








