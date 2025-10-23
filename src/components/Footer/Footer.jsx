import React from 'react'
import styles from './Footer.module.css'
import lodo from "./../../assets/Vector.jpg"
import { t } from 'i18next'
import { useTranslation } from 'react-i18next';

export default function Footer() {
      const { t } = useTranslation();
  
  return (
    <>
      <div className="container-fluid">
      <div className="row maincolor1 py-4">
        
        {/* Brand Section - First on mobile, last on desktop */}
        <div className="col-12 col-md-2 order-3 order-md-3 mb-4 mb-md-0">
          <div className="d-flex justify-content-center align-items-center flex-column">
            <img src={lodo} alt="" className="rounded-circle mb-2" style={{maxWidth: '60px', height: 'auto'}} />
            <h4 className="pSizetitle fs-5 text-center mb-1">{t("brandName")}</h4>
            <p className="your colorGray text-center mb-0">{t("slogan")}</p>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="col-12 col-md-4 order-1 order-md-1 mb-3 mb-md-0">
          <div className="d-flex justify-content-center justify-content-md-center align-items-center h-100">
            <p className="pSize text-center text-md-start mb-0">{t("copyright")}</p>
          </div>
        </div>

        {/* Main Navigation and Links Section */}
        <div className="col-12 col-md-6 order-2 order-md-2">
          <div className="row g-3">
            
            {/* Top Links Row - Terms, About, Contact, Privacy */}
            <div className="col-12">
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 gap-md-4 mb-3">
                <p className="pSizetitle mb-0">{t("terms")}</p>
                <p className="pSizetitle mb-0">{t("about")}</p>
                <p className="pSizetitle mb-0">{t("contact")}</p>
                <p className="pSizetitle mb-0">{t("privacy")}</p>
              </div>
            </div>

            {/* Navigate and Services Section */}
            <div className="col-12">
              <div className="row">
                
                {/* Navigate Column */}
                <div className="col-6 col-sm-4 col-md-6 mb-3 mb-md-0">
                  <p className="pSizetitle mb-2">{t("navigate")}</p>
                  <div className="pSize">
                    <p className="mb-1">{t("categoriess")}</p>
                    <p className="mb-1">{t("subcategories")}</p>
                    <p className="mb-0">{t("products")}</p>
                  </div>
                </div>

                {/* Services Column */}
                <div className="col-6 col-sm-4 col-md-6">
                  <p className="pSizetitle mb-2">{t("services")}</p>
                  <div className="pSize">
                    <p className="mb-1">{t("service1")}</p>
                    <p className="mb-1">{t("service2")}</p>
                    <p className="mb-1">{t("service3")}</p>
                    <p className="mb-1">{t("service4")}</p>
                    <p className="mb-0">{t("privacy")}</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
        /* Mobile First Approach */
        @media (max-width: 767.98px) {
          .maincolor1 {
            text-align: center;
          }
          
          .pSize, .pSizetitle {
            font-size: 0.875rem;
          }
          
          .gap-3 {
            gap: 1rem !important;
          }
        }

        /* Tablet */
        @media (min-width: 768px) and (max-width: 991.98px) {
          .pSize {
            font-size: 0.9rem;
          }
          
          .pSizetitle {
            font-size: 1rem;
          }
        }

        /* Desktop */
        @media (min-width: 992px) {
          .gap-4 {
            gap: 2rem !important;
          }
        }

        /* Hover effects */
        .pSizetitle:hover {
          opacity: 0.8;
          cursor: pointer;
        }

        /* Ensure proper spacing */
        .row.g-3 > * {
          padding: 0.5rem;
        }
      `}</style>
    </div>
      
    </>
  )
}
