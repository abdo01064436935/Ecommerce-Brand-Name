import React from "react";
import styles from "./BrowseByCat.module.css";
import frame from "./../../assets/Frame 1000004228.png";
import { t } from "i18next";
import { useTranslation } from "react-i18next";
export default function BrowseByCat() {
    const { t } = useTranslation();
  
  function getTiltClass(index) {
    const classes = [
      "tilt-left",
      "tilt-slight-left",
      "no-tilt",
      "tilt-slight-right",
      "tilt-right",
    ];
    return classes[index] || "";
  }

  return (
    <>
      <div className=" mt-5">
        <h2 className="text-center mb-4">{t("browseByCategory")}</h2>

        <div
          id="customCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          {/* Indicators (dots) */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#customCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#customCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
          </div>

          <div className="carousel-inner">
            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="d-flex justify-content-between align-items-center">
                {["img1", "img2", "img3", "img4", "img5"].map((img, index) => (
                  <div
                    key={img}
                    className={`card-wrapper ${getTiltClass(index)}`}
                  >
                    <div className="card">
                      <img src={frame} className="card-img" alt={img} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="d-flex justify-content-between align-items-center">
                {["img6", "img7", "img8", "img9", "img10"].map((img, index) => (
                  <div
                    key={img}
                    className={`card-wrapper ${getTiltClass(index)}`}
                  >
                    <div className="card">
                      <img src={frame} className="card-img" alt={img} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#customCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">{t("previous")}</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#customCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">{t("next")}</span>
          </button>

        </div>
        <div className="text-center my-4">
          <a href="/category">
            
            <button className="btnMore   ">{t("more")}</button>
          </a>
        </div>
      </div>

    </>
  );
}
