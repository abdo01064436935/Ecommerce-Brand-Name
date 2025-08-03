import React from 'react'
import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../../../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import styles from './Navbar.module.css'
import { AiFillShopping } from 'react-icons/ai'
import { FaHeart } from 'react-icons/fa'
import { TbWorld } from 'react-icons/tb'
import { IoPerson } from 'react-icons/io5'
import logo from "./../../assets/Vector.jpg"
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18next from 'i18next'
export default function Navbar() {

  const { t } = useTranslation();



  return (
    <>
         <nav className="navbar  navbar-expand-lg bg-whit maincolorFont  d-flex py-4 ">
        <div className="container-fluid ">
          <div className="image mx-5 d-flex justify-content-center align-items-center ">
            <div className="img pe-2 ">
              <img src={logo} alt="" className="w-100" />
            </div>

            <Link className="navbar-brand fw-bolder maincolorFont" href="#">
              {t("brand")}
              <p className="fw-normal colorGray ">{t("YOUR RSLGAN HERE")}</p>
            </Link>
          </div>

          <form className="d-flex w-50  " role="search">
            <input
              className="search form-control  w-75"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="search rounded-4" type="submit">
              {t("search")}
            </button>
          </form>
          <div className="icons  my-3 me-5  d-flex justify-content-between align-align-items-center fs-3">
            <Link to="myCart">
                  <i>
              <AiFillShopping className="me-4" />
            </i></Link>
           <Link to="myWishlist" className="me-2  "> <i>
              <FaHeart />
            </i></Link>
          <div className=" mt-3  d-flex justify-content-center align-items-center">
          {/* Person Icon Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-outline-black dropdown-toggle d-flex align-items-center"
              type="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fs-4 pt-2">  <TbWorld /> </i>
              
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
            <Link onClick={()=>{
                i18next.changeLanguage("en")
            }}>  <li className="dropdown-item">{t("English")}</li></Link>
              <Link onClick={()=>{
                i18next.changeLanguage("ar")
              }}> <li className="dropdown-item">{}{t("Arabic")}</li></Link>
            </ul>
          </div>
        </div>
         
      <div className=" ">
        <div className="d-flex   justify-content-center align-items-center">
          {/* Person Icon Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-outline-black dropdown-toggle d-flex align-items-center"
              type="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fs-4 ">  <IoPerson /> </i>
              
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
            <Link to="login">  <li className="dropdown-item">{}{t("Login")}</li></Link>
              <Link to="register"> <li className="dropdown-item">{t("Register")}</li></Link>
            </ul>
          </div>
        </div>
      </div>
      
          </div>
        </div>
      </nav>

      <nav className="navbar navbar-expand-lg nav2 maincolor1 ">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className="collapse navbar-collapse d-flex justify-content-center align-items-center p-2"
            id="navbarNavDropdown"
          >
            <ul className="navbar-nav ">
              <li className="nav-item px-5">
                <a className="" href="/" aria-current="page" >
                  {t("Home")}
                </a>
              </li>
              
              <li className="nav-item dropdown px-4 ">
                <a
                  className="nav-a dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {t("Categories")}
                </a>
                <ul className="dropdown-menu ">
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category1")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category2")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category3")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category4")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category5")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category6")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category7")}
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                    </a>
                  </li>
                 
                  <li>
                    <a className="dropdown-item" href="#">
                      {t("category8")}
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item px-4">
                <a className="" href="/myOrder">
                  {t("My Orders")}                </a>
              </li>
              <li className="nav-item px-4">
                <a className="" href="/offers">
                  {t("Offers")}
                </a>
              </li>
              <li className="nav-item px-4">
                <a className="" href="/offers">
                  {t("Store Orders")}
                </a>
              </li>
              <li className="nav-item px-4">
                <a className="" href="/aboutUs">
                  {t("About Us")}
                </a>
              </li>
              <li className="nav-item px-4">
                <a className="" href="/contactUs">
                  {t("Contact Us")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      
    </>
  )
}
