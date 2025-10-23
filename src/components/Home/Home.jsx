import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";
import BrowseByCat from "../browseByCat/browseByCat";
import ImageSlider from "../imageSlider/imageSlider";
import PopProductAndOffers from "../PopProductAndOffers/PopProductAndOffers";
import PersonalData from "../PersonalData/PersonalData";
import OrderConfirmation from "../OrderConfirmation/OrderConfirmation";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { TokenContext } from '../../../Context/TokenContext.jsx'
import { useContext } from "react";

export default function Home() {
  const { t } = useTranslation();
  let navigate = useNavigate();


        let {token, setToken} = useContext(TokenContext);
   console.log(token);
      


  const [categorySlide, setCategorySlide] = useState(0);

  const products = [
    { id: 1, name: "Product Name", price: "450 LE" },
    { id: 2, name: "Product Name", price: "450 LE" },
    { id: 3, name: "Product Name", price: "450 LE" },
    { id: 4, name: "Product Name", price: "450 LE" },
  ];

  const offers = [
    { id: 1, name: "Product Name", price: "200 LE" },
    { id: 2, name: "Product Name", price: "250 LE" },
    { id: 3, name: "Product Name", price: "300 LE" },
    { id: 4, name: "Product Name", price: "350 LE" },
  ];

  const categories = [
    "Category 1",
    "Category 2",
    "Category 3",
    "Category 4",
    "Category 5",
    "Category 6",
    "Category 7",
    "Category 8",
  ];

  const nextCategorySlide = () => {
    setCategorySlide((prev) => (prev + 1) % Math.ceil(categories.length / 5));
  };

  const prevCategorySlide = () => {
    setCategorySlide((prev) =>
      prev === 0 ? Math.ceil(categories.length / 5) - 1 : prev - 1
    );
  };


 async function refresh(token) {
  if (!token) {
    console.error("No refresh token available");
    return null;
  }
   
  try {
    const response = await axios.post(
      "/api/Auth/refresh-token", 
      { refreshToken: token }, 
      { 
        headers: { 
          "Content-Type": "application/json" 
        } 
      }
    );
    
    console.log('Refresh response:', response.data);
    
    // تحقق من وجود التوكن الجديد
    if (response.data.token || response.data.accessToken) {
      const newToken = response.data.token || response.data.accessToken;
      setToken(newToken);
      localStorage.setItem('userToken', newToken);
      return newToken;
    }
    
    return null;
    
  } catch (err) {
    console.error('Refresh token error:', err.response?.data || err.message);
    
    if (err.response?.status === 401) {
      // التوكن غير صالح - قم بتسجيل خروج المستخدم
      localStorage.removeItem('userToken');
      localStorage.removeItem('refreshToken'); // إزالة refresh token أيضاً
navigate("/login");
    }
    
    return null;
  }
}

// دالة التحقق من صحة التوكن المُصححة
async function validateToken() {
  try {
    const token = localStorage.getItem('userToken');
   
    if (!token) {
      console.log('No token found');
      return null;
    }
    
    const response = await axios.get("/api/Auth/validate-token", {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });
   
    console.log('Token is valid:', response.data);
    return response.data;
   
  } catch (error) {
    console.error('Token validation failed:', error.response?.data || error.message);
   
    if (error.response?.status === 401) {
      // التوكن غير صالح - جرب تحديث التوكن
      const refreshToken = localStorage.getItem('refreshToken');
      
      if (refreshToken) {
        const newToken = await refresh(refreshToken);
        if (newToken) {
          // إعادة المحاولة بالتوكن الجديد
          return await validateToken();
        }
      }
      
      // إذا فشل التحديث أيضاً
      localStorage.removeItem('userToken');
      localStorage.removeItem('refreshToken');
      navigate("/login");
    }
   
    return null;
  }
}

// استخدام الدوال داخل الكومبوننت
function AuthComponent() {
  const [token, setToken] = useState(null);
  
  useEffect(() => {
    // تحقق من وجود توكن عند تحميل الكومبوننت
    const storedToken = localStorage.getItem('userToken');
    if (storedToken) {
      setToken(storedToken);
      validateToken(); // تحقق من صحة التوكن المحفوظ
    }
  }, []);
  
  useEffect(() => {
    if (token) {
      // يمكنك إضافة منطق إضافي هنا حسب الحاجة
      console.log('Token updated:', token);
    }
  }, [token]);
  
  // باقي منطق الكومبوننت...
}

// دالة مساعدة للتعامل مع الطلبات التي تحتاج مصادقة
async function authenticatedRequest(url, options = {}) {
  let token = localStorage.getItem('userToken');
  
  if (!token) {
    throw new Error('No authentication token found');
  }
  
  try {
    // جرب الطلب بالتوكن الحالي
    const response = await axios({
      url,
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response;
    
  } catch (error) {
    // إذا كان الخطأ 401، جرب تحديث التوكن
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken');
      
      if (refreshToken) {
        const newToken = await refresh(refreshToken);
        
        if (newToken) {
          // أعد المحاولة بالتوكن الجديد
          return await axios({
            url,
            ...options,
            headers: {
              ...options.headers,
              'Authorization': `Bearer ${newToken}`,
              'Content-Type': 'application/json'
            }
          });
        }
      }
      
      // إذا فشل التحديث، أعد توجيه للتسجيل
      localStorage.clear();
    navigate('/login');    }
    
    throw error;
  }
}

  
    


  

  return (
    <>
      <div className="container-fluid bg-light min-vh-100 p-3">
        <style>
          {`
          .hover-zoom {
            transition: transform 0.3s ease-in-out;
          }
          .hover-zoom:hover {
            transform: scale(1.05);
          }
          .category-container {
            overflow: hidden;
          }
          .category-slider {
            display: flex;
            transition: transform 0.5s ease-in-out;
            transform: translateX(-${categorySlide * 100}%);
          }
          .category-slide {
            min-width: 100%;
            display: flex;
            gap: 1rem;
          }
        `}
        </style>
        {/* Recently Arrived Section */}
        <div className="row  my-5">
          <div className="col-lg-3 col-md-4  bg-gray">
            <div className="h-100 d-flex flex-column justify-content-center">
              <h1 className="fw-bold text-dark mb-3">{t("titlee")}</h1>
              <h3 className="text-muted  mb-3">{t("subtitleee")}</h3>
              <h5 className="text-muted  lh-sm">{t("descriptionn")}</h5>
            </div>
          </div>

          <div className="col-lg-9 col-md-8">
            <div className="row g-3">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="card h-100 border-0 shadow-sm hover-zoom">
                  <div
                    className="card-body d-flex align-items-center justify-content-center bg-light"
                    style={{ minHeight: "400px" }}
                  >
                    <div className="text-center text-muted">
                      <svg
                        width="48"
                        height="48"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                        <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093L6.52 10.77l-2.805-2.804a.5.5 0 0 0-.707 0L1.002 9.972V3a1 1 0 0 1 1-1h12z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="card h-100 border-0 shadow-sm hover-zoom">
                  <div
                    className="card-body d-flex align-items-center justify-content-center bg-light"
                    style={{ minHeight: "400px" }}
                  >
                    <div className="text-center text-muted">
                      <svg
                        width="48"
                        height="48"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                        <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093L6.52 10.77l-2.805-2.804a.5.5 0 0 0-.707 0L1.002 9.972V3a1 1 0 0 1 1-1h12z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 d-none d-lg-block">
                <div className="card h-100 border-0 shadow-sm hover-zoom">
                  <div
                    className="card-body d-flex align-items-center justify-content-center bg-light"
                    style={{ minHeight: "400px" }}
                  >
                    <div className="text-center text-muted">
                      <svg
                        width="48"
                        height="48"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                        <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093L6.52 10.77l-2.805-2.804a.5.5 0 0 0-.707 0L1.002 9.972V3a1 1 0 0 1 1-1h12z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Browse by Category Section */}
        <div className="mb-5">
          <h1 className="text-center fw-bold text-dark mb-4">
            {t("browseByCategory")}
          </h1>

          <div className="position-relative">
            <div className="category-container">
              <div className="category-slider">
                {Array.from(
                  { length: Math.ceil(categories.length / 5) },
                  (_, slideIndex) => (
                    <div key={slideIndex} className="category-slide">
                      {categories
                        .slice(slideIndex * 5, (slideIndex + 1) * 5)
                        .map((category, index) => (
                          <div
                            key={slideIndex * 5 + index}
                            className="flex-fill"
                          >
                            <div className="card h-100 border-0 shadow-sm hover-zoom">
                              <div
                                className="card-body d-flex align-items-center justify-content-center bg-secondary bg-opacity-25"
                                style={{ minHeight: "300px" }}
                              >
                                <span className="text-muted small">
                                  {category}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevCategorySlide}
              className="btn btn-dark btn-sm position-absolute top-50 start-0 translate-middle-y rounded-circle d-none d-lg-block"
              style={{ left: "-15px", width: "35px", height: "35px" }}
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
                />
              </svg>
            </button>
            <button
              onClick={nextCategorySlide}
              className="btn btn-dark btn-sm position-absolute top-50 end-0 translate-middle-y rounded-circle d-none d-lg-block"
              style={{ right: "-15px", width: "35px", height: "35px" }}
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                />
              </svg>
            </button>
          </div>

          {/* Pagination dots */}
          <div className="text-center mt-3">
            {Array.from(
              { length: Math.ceil(categories.length / 5) },
              (_, index) => (
                <span
                  key={index}
                  className={`${
                    index === categorySlide ? "bg-dark" : "bg-secondary"
                  } rounded-circle d-inline-block me-1`}
                  style={{ width: "8px", height: "8px" }}
                ></span>
              )
            )}
          </div>

          <div className="text-center mt-3">
            <button className="btn btn-dark btn-sm px-5 ">
              <Link to="category" className="text-white">
                {t("more")}
              </Link>
            </button>
          </div>
        </div>

        {/* Popular Products Section */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-dark mb-0">{t("popularProductss")}</h2>
           <Link to="popularProduct">
            <button className="btn btn-link text-dark text-decoration-none p-0">
              {t("more")}
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="ms-1"
              >
                <path
                  fillRule="evenodd"
                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                />
              </svg>
            </button>
           </Link>
          </div>

          <div className="row g-3">
            {products.map((product) => (
              <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                <Link to="product">
                  {" "}
                  <div className="card h-100 border-0 shadow-sm hover-zoom">
                    <div
                      className="card-body d-flex align-items-center justify-content-center bg-light"
                      style={{ minHeight: "300px" }}
                    >
                      <div className="text-center text-muted">
                        <svg
                          width="48"
                          height="48"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                          <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093L6.52 10.77l-2.805-2.804a.5.5 0 0 0-.707 0L1.002 9.972V3a1 1 0 0 1 1-1h12z" />
                        </svg>
                      </div>
                    </div>
                    <div className="card-footer bg-white border-0 text-center">
                      <div className="small text-muted">
                        {t("productNameeeee")}
                      </div>
                      <div className="fw-semibold">{t("priceeeee")}</div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Offers Section */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-dark mb-0">{t("Offers")}</h2>
            <Link to="offers">
            <button className="btn btn-link text-dark text-decoration-none p-0">
              {t("more")}
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="ms-1"
              >
                <path
                  fillRule="evenodd"
                  d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                />
              </svg>
            </button>
            </Link>
          </div>

          <div className="row g-3">
            {offers.map((offer) => (
              <div key={offer.id} className="col-lg-3 col-md-4 col-sm-6">
                <Link to="product">
                  <div className="card h-100 border-0 shadow-sm hover-zoom">
                    <div
                      className="card-body d-flex align-items-center justify-content-center bg-light"
                      style={{ minHeight: "250px" }}
                    >
                      <div className="text-center text-muted">
                        <svg
                          width="48"
                          height="48"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                          <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093L6.52 10.77l-2.805-2.804a.5.5 0 0 0-.707 0L1.002 9.972V3a1 1 0 0 1 1-1h12z" />
                        </svg>
                      </div>
                    </div>
                    <div className="card-footer bg-white border-0 text-center">
                      <div className="small text-muted">{offer.name}</div>
                      <div className="fw-semibold">
                        {t("priceee")} {t("currencyyy")}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="login">
              
              <button className="btn btn-dark px-5">{t("shopNow")}</button>
            </Link>
          </div>
        </div>
      </div>
    
    </>
  );
}
