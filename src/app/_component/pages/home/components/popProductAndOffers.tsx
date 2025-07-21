import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { frame } from '@/app/Assets/Images'            

import { FaArrowRight } from 'react-icons/fa'

export default function PopProductAndOffers() {
  return (
    <>
    <div className="layer maincolor1">

          <div className=" mt-5 ">
        <div className=" d-flex justify-content-between   ">
            <h2 className=" mx-4 my-4">Popular Products </h2>
            <Link href="/popularProduct" className="f mx-4 my-4"><i > <span>More</span> <FaArrowRight /></i></Link>
        </div>

        <div id="zoomCarousel" className="carousel slide" data-bs-ride="carousel">
          {/* Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#zoomCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#zoomCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          </div>

          <div className="carousel-inner">

            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img1', 'img2', 'img3', 'img4', 'img5'].map((img) => (
                  <div key={img} className="card-wrapper">
                   <Link href="/product">
                    <div className="card">
                      <Image src={frame} className="card-img zoom-on-hover" alt={img} />
                     
                    </div>
                   </Link>
                     <p className="text-center pt-5  m-0">Product Name</p>
                      <p  className="text-center ">450 LE</p>
                  </div>
                ))}
              </div>
              
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img6', 'img7', 'img8', 'img9', 'img10'].map((img) => (
                  <div key={img} className="card-wrapper">
                    <Link href="/product">
                    <div className="card">
                      <Image src={frame} className="card-img zoom-on-hover" alt="" />
                  
                    </div>
                    </Link>
                         <p className="text-center pt-5  m-0">Product Name</p>
                      <p  className="text-center ">450 LE</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#zoomCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#zoomCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>


     
      <div className=" mt-5">
         <div className=" d-flex justify-content-between ">
            <h2 className=" mx-4 my-4">Offers </h2>
            <Link href="/offers" className="f mx-4 my-4"><i > <span>More</span> <FaArrowRight /></i></Link>
        </div>

        <div id="customClassCarousel" className="carousel slide" data-bs-ride="carousel">
          
          {/* Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#customClassCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#customClassCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          </div>

          <div className="carousel-inner">

            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img1', 'img2', 'img3', 'img4', 'img5'].map((img) => (
                  <div key={img} className="carousel-box">
                   <Link href="/product">
                    <div className="image-container">
                      <Image src={frame} className="carousel-image hover-zoom" alt="" />
                    </div>
                   </Link>
                      <p className="text-center pt-5  m-0">Product Name</p>
                      <p  className="text-center ">450 LE</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img6', 'img7', 'img8', 'img9', 'img10'].map((img) => (
                  <div key={img} className="carousel-box">
                  <Link href="/product">
                  <div className="image-container">
                      <Image src={frame} className="carousel-image hover-zoom" alt={img} />
                    </div>
                  </Link>
                     <p className="text-center pt-5  m-0">Product Name</p>
                      <p  className="text-center ">450 LE</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#customClassCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#customClassCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
  
    </div>
       <div className="text-center my-4">
        <Link href="/login"> <button className="btnShop ">Shop now</button></Link>
     </div>







    


     
      
    </>
  )
}
