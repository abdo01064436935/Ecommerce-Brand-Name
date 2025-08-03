import React from "react";
import styles from "./ImageSlider.module.css";
import frame from "./../../assets/Frame 1000004228.png";
import { t } from "i18next";
import { useTranslation } from "react-i18next";

export default function ImageSlider() {
  const { t } = useTranslation();

  return (
    <>
      <div className="row maincolor1 maincolorFont d-flex my-5  p-5  ">
        <div className=" col-md-3 py-5   maincolor1">
          <div className="con ">
            <h1>{t("titlee")}</h1>
            <h3>{t("subtitleee")}</h3>
            <p>{t("descriptionn")}</p>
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
  );
}
