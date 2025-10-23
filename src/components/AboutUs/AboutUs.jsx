import React from "react";
import styles from "./AboutUs.module.css";
import { BsExclamationCircle } from "react-icons/bs";
import { useTranslation } from "react-i18next";

export default function AboutUs() {

    const { t } = useTranslation();
  
 
    



  return (
    <>
      <div className="container p-5">
        <div>
          <div className="caption d-flex">
            <i className="mx-2">
              <BsExclamationCircle />
            </i>
            <h4>{t("aboutUs")}</h4>
          </div>
          <h3 className="mt-4">{t("whoIsBrand")}</h3>
          <div className="w-25">
            <h4 className="text-muted">
              {t("subtitle")}
            </h4>
          </div>

          <div className="w-75">
            <p>
              {t("description")}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
