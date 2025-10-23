import React, { useContext, useEffect, useState } from 'react'
import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../../../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import styles from './Navbar.module.css'
import { AiFillShopping } from 'react-icons/ai'
import { FaHeart } from 'react-icons/fa'
import { TbWorld } from 'react-icons/tb'
import { IoPerson } from 'react-icons/io5'
import logo from "./../../assets/Vector.jpg"
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18next from 'i18next'
import { TokenContext } from '../../../Context/TokenContext.jsx'
export default function Navbar() {
  let navigate = useNavigate();


   let {token, setToken} = useContext(TokenContext);
   console.log(token);


   function logout(){
      localStorage.removeItem("userToken");
      setToken(null);
      navigate("/login");
   }
   

  const { t, i18n  } = useTranslation();


  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRTL, setIsRTL] = useState(false);

  // Check if current language is RTL
  useEffect(() => {
    const updateDirection = () => {
      const currentLang = i18n.language || 'en';
      const isArabic = currentLang === 'ar';
      setIsRTL(isArabic);
      document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
      document.documentElement.lang = currentLang;
    };

    updateDirection();
    i18n.on('languageChanged', updateDirection);

    return () => {
      i18n.off('languageChanged', updateDirection);
    };
  }, [i18n]);

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
  };


  return (
    <>
            {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg bg-white maincolorFont py-3 border-bottom">
        <div className="container-fluid px-3 px-md-5">
          {/* Brand Section */}
          <div className="d-flex align-items-center flex-shrink-0">
            <div className="me-2">
              <img src={logo} alt="Logo" style={{ width: '40px', height: '40px' }} />
            </div>
            <div className="navbar-brand fw-bolder maincolorFont mb-0">
              <h2 className="fw-bold"> {t("brand")}</h2>
                            <p className="fw-normal colorGray m-0 p-0 d-none d-sm-block" style={{ fontSize: '12px' }}>
                {t("YOUR RSLGAN HERE")}
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="d-none d-lg-flex flex-grow-1 mx-5">
            <div className={token ? "d-flex w-100" : "d-none"} style={{ maxWidth: '900px' }}>
              <input
                className="form-control search"
                type="search"
                placeholder={t("Search")}
                aria-label="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ borderRadius: '4px 0 0 4px' }}
              />
              <button 
                className="btn btn-primary search rounded-3"
                type="button"
                onClick={handleSearch}
                style={{ borderRadius: '0 4px 4px 0' }}
              >
                {t("Search")}
              </button>
            </div>
          </div>

          {/* Right Icons Section */}
          <div className="d-flex align-items-center mx-5">
            {/* Desktop Icons */}
            <div className="d-none d-md-flex align-items-center">
              {/* Shopping Cart */}
              <Link to="myCart" className={token ? "text-decoration-none me-2" : "d-none"}>
              <button className=" btn btn-outline-secondary">                <AiFillShopping className=" fs-4 text-gray" />
</button>              </Link>

              {/* Wishlist */}
              <Link to="myWishlist" className={token ? "text-decoration-none me-2" : "d-none"}>
              <button className=" btn btn-outline-secondary">                <FaHeart className=" fs-4 text-gray" />
</button>
                            </Link>

              {/* Language Dropdown */}
              <div className="dropdown me-2">
                <button
                  className={`btn btn-outline-secondary dropdown-toggle d-flex align-items-center ${isRTL ? 'dropdown-toggle-rtl' : ''}`}
                  type="button"
                  id="languageDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <TbWorld className="fs-4" />
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="languageDropdown">
                  <li>
                    <button 
                      className="dropdown-item"
                      onClick={() => i18next.changeLanguage("en")}
                    >
                      {t("English")}
                    </button>
                  </li>
                  <li>
                    <button 
                      className="dropdown-item"
                      onClick={() => i18next.changeLanguage("ar")}
                    >
                      {t("Arabic")}
                    </button>
                  </li>
                </ul>
              </div>

              {/* Person Dropdown */}
              <div className="dropdown me-2">
                <button
                  className={`btn btn-outline-secondary dropdown-toggle d-flex align-items-center ${isRTL ? 'dropdown-toggle-rtl' : ''}`}
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <IoPerson className="fs-4" />
                </button>
               {token ? <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                  <li>
                    <Link to="personalData"  className="dropdown-item">
                      {t("Personal data")}
                    </Link>
                  </li>
                  <li>
                    
                    <a href="#" onClick={()=>logout()}  className="dropdown-item">
                      
                      {t("Logout")}
                    </a>
                  </li>
                </ul> :  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                  <li>
                    <Link to="login" className="dropdown-item">
                      {t("Login")}
                    </Link>
                  </li>
                  <li>
                    <Link to="register" className="dropdown-item">
                      {t("Register")}
                    </Link>
                  </li>
                </ul> }
              </div>
            </div>

            {/* Mobile Toggle Button */}
            <button
              className="navbar-toggler border-0 ms-2"
              type="button"
              onClick={handleNavCollapse}
              aria-controls="navbarNav"
              aria-expanded={!isNavCollapsed}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Secondary Navigation */}
    {token ?   <nav className="navbar navbar-expand-lg nav2 maincolor1 py-2">
        <div className="container-fluid px-3">
          {/* Collapsible Navigation */}
          <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="navbarNav">
            
            {/* Mobile Search (appears when collapsed) */}
            <div className="d-lg-none mb-3">
              <div className="d-flex">
                <input
                  className="form-control search me-2"
                  type="search"
                  placeholder={t("Search")}
                  aria-label="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  className="btn btn-primary search"
                  type="button"
                  onClick={handleSearch}
                >
                  {t("Search")}
                </button>
              </div>
            </div>

            {/* Mobile Icons (appears when collapsed) */}
            <div className="d-md-none mb-3">
              <div className="d-flex justify-content-around align-items-center py-2 border-top border-bottom">
                <Link to="myCart" className="text-decoration-none">
                  <AiFillShopping className="fs-3 text-dark" />
                </Link>
                <Link to="myWishlist" className="text-decoration-none">
                  <FaHeart className="fs-4 text-dark" />
                </Link>
                
                {/* Mobile Language Dropdown */}
                <div className="dropdown">
                  <button
                    className="btn btn-link text-dark p-0"
                    type="button"
                    id="mobileLangDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <TbWorld className="fs-3" />
                  </button>
                  <ul className="dropdown-menu" aria-labelledby="mobileLangDropdown">
                    <li>
                      <button 
                        className="dropdown-item"
                        onClick={() => i18next.changeLanguage("en")}
                      >
                        {t("English")}
                      </button>
                    </li>
                    <li>
                      <button 
                        className="dropdown-item"
                        onClick={() => i18next.changeLanguage("ar")}
                      >
                        {t("Arabic")}
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Mobile Person Dropdown */}
                <div className="dropdown">
                  <button
                    className="btn btn-link text-dark p-0"
                    type="button"
                    id="mobileUserDropdown"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <IoPerson className="fs-3" />
                  </button>

                  {token ? <ul className="dropdown-menu" aria-labelledby="mobileUserDropdown">
                    <li>
                      <Link to="login" className="dropdown-item">
                        {t("Login")}
                      </Link>
                    </li>
                    <li>
                      <Link to="register" className="dropdown-item">
                        {t("Register")}
                      </Link>
                    </li>
                  </ul> : <ul className="dropdown-menu" aria-labelledby="mobileUserDropdown">
                    <li>
                      <Link to="personalData" className="dropdown-item">
                        {t("personal data")}
                      </Link>
                    </li>
                    <li>
                      <a onClick={() =>logout()} href="#"  className="dropdown-item">
                        {t("Logout")}
                      </a>
                    </li>
                  </ul>}
                 



                  
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            {token ? <ul className="navbar-nav w-100 d-lg-flex justify-content-center">
              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="/"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("Home")}
                </Link>
              </li>

              <li className="nav-item dropdown px-2 px-lg-4">
                <Link
                  className={`nav-link dropdown-toggle text-decoration-none ${isRTL ? 'dropdown-toggle-rtl' : ''}`}
                  to="category"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {t("Categories")}
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="#">{t("category1")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category2")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category3")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category4")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category5")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category6")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category7")}</Link></li>
                  <li><Link className="dropdown-item" to="#">{t("category8")}</Link></li>
                </ul>
              </li>

              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="/myOrder"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("My Orders")}
                </Link>
              </li>

              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="/offers"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("Offers")}
                </Link>
              </li>

              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="#"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("Store Orders")}
                </Link>
              </li>

              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="/aboutUs"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("About Us")}
                </Link>
              </li>

              <li className="nav-item px-2 px-lg-4">
                <Link 
                  className="nav-link text-decoration-none" 
                  to="/contactUs"
                  onClick={() => setIsNavCollapsed(true)}
                >
                  {t("Contact Us")}
                </Link>
              </li>
            </ul> : null}
          </div>
        </div>
      </nav> : null }

      {/* Custom Responsive Styles */}
      <style jsX>{`
        .navbar {
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .nav-link:hover {
          color: #0056b3 !important;
        }
        
        .dropdown-toggle::after {
          margin-left: 0.5em;
        }
        
        @media (max-width: 991.98px) {
          .navbar-collapse {
            margin-top: 1rem;
          }
          
          .nav-item {
            padding: 0.5rem 0 !important;
            border-bottom: 1px solid #eee;
          }
          
          .nav-item:last-child {
            border-bottom: none;
          }
          
          .dropdown-menu {
            position: static !important;
            float: none !important;
            width: 100% !important;
            margin-top: 0 !important;
            background-color: #f8f9fa !important;
            border: none !important;
            box-shadow: none !important;
          }
        }
        
        @media (max-width: 767.98px) {
          .navbar-brand {
            font-size: 1.1rem !important;
          }
          
          .fs-3 {
            font-size: 1.5rem !important;
          }
          
          .fs-4 {
            font-size: 1.25rem !important;
          }
        }
        
        @media (max-width: 575.98px) {
          .container-fluid {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
          
          .navbar-brand {
            font-size: 1rem !important;
          }
        }
        
        .btn-link:focus {
          box-shadow: none;
        }
        
        .navbar-toggler:focus {
          box-shadow: none;
        }
      `}</style>
      
    </>
  )
}
