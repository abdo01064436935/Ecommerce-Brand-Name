import React from 'react'
import styles from './PopProductAndOffers.module.css'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import frame from "./../../assets/Frame 1000004228.png"
import { useTranslation } from 'react-i18next';


export default function PopProductAndOffers() {

                const { t } = useTranslation();



  return (
    <>
          <div className="layer maincolor1">

          <div className=" mt-5 ">
        <div className=" d-flex justify-content-between   ">
            <h2 className=" mx-4 my-4">{t("popularProducts")}</h2>
            <Link to="popularProduct" className="f mx-4 my-4"><i > <span>{t("moree")}</span> <FaArrowRight /></i></Link>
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
                   <Link to="product">
                    <div className="card">
                      <img src={frame} className="card-img zoom-on-hover" alt={img} />
                     
                    </div>
                   </Link>
                     <p className="text-center pt-5  m-0">{t("productNameeee")}</p>
                      <p  className="text-center ">{t("priceeee")}</p>
                  </div>
                ))}
              </div>
              
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img6', 'img7', 'img8', 'img9', 'img10'].map((img) => (
                  <div key={img} className="card-wrapper">
                    <Link to="product">
                    <div className="card">
                      <img src={frame} className="card-img zoom-on-hover" alt="" />
                  
                    </div>
                    </Link>
                         <p className="text-center pt-5  m-0">{t("productNameeee")}</p>
                      <p  className="text-center ">{t("moree")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#zoomCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">{t("previousss")}</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#zoomCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">{t("nexttt")}</span>
          </button>
        </div>
      </div>


     
      <div className=" mt-5">
         <div className=" d-flex justify-content-between ">
            <h2 className=" mx-4 my-4">{t("offers")} </h2>
            <Link to="offers" className="f mx-4 my-4"><i > <span>{t("moree")}</span> <FaArrowRight /></i></Link>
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
                   <Link to="product">
                    <div className="image-container">
                      <img src={frame} className="carousel-image hover-zoom" alt="" />
                    </div>
                   </Link>
                      <p className="text-center pt-5  m-0">{t("productNameeee")}</p>
                      <p  className="text-center ">{t("priceeee")}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="d-flex justify-content-between align-items-center maincolor1">
                {['img6', 'img7', 'img8', 'img9', 'img10'].map((img) => (
                  <div key={img} className="carousel-box">
                  <Link to="product">
                  <div className="image-container">
                      <img src={frame} className="carousel-image hover-zoom" alt={img} />
                    </div>
                  </Link>
                     <p className="text-center pt-5  m-0">{t("productNameeee")}</p>
                      <p  className="text-center ">{t("priceeee")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#customClassCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">{t("previousss")}</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#customClassCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">{t("nexttt")}</span>
          </button>
        </div>
      </div>
  
    </div>
       <div className="text-center my-4">
        <Link to="login"> <button className="btnShop ">{t("shopNow")}</button></Link>
     </div>
      
    </>
  )
}
