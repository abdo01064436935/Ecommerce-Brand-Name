import React, { useState } from 'react'
import styles from './Product.module.css'
import frame from "./../../assets/Frame 1000004228.png"
import { IoHeartSharp } from 'react-icons/io5'
import { IoIosStar } from 'react-icons/io'
import { FaArrowRight, FaCaretUp, FaSortDown } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'


export default function Product() {

                      const { t } = useTranslation();
  

  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const addToCart = () => {
    // Add your cart logic here
    alert(`Added ${quantity} item(s) to cart!`);
  };

















    // This will come from server - fake value for now
  const serverRating = 3.5;
  const totalReviews = 127;

  // Function to render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <span
            key={i}
            style={{ 
              color: '#ffc107', 
              fontSize: '24px'
            }}
          >
            ★
          </span>
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <span key={i} style={{ position: 'relative', fontSize: '24px' }}>
            <span style={{ color: '#e4e5e9' }}>★</span>
            <span 
              style={{ 
                position: 'absolute', 
                left: 0, 
                color: '#ffc107',
                width: '50%',
                overflow: 'hidden'
              }}
            >
              ★
            </span>
          </span>
        );
      } else {
        stars.push(
          <span
            key={i}
            style={{ 
              color: '#e4e5e9', 
              fontSize: '24px'
            }}
          >
            ★
          </span>
        );
      }
    }
    
    return stars;
  };


  return (
    <>


    
  <div>
  {/* {/* Header */} 

   {/* Main Content */}
  <main className="container mt-4">
    <div className="row">
       {/* Product Images */} 
      <div className="col-lg-6">
        <div className="row">

             {/* Main Image */} 
          <div className="col">
            <div className="product-image-placeholder">
              <div className="image-icon" />
            </div>
          </div>
           {/* Thumbnails */}
          <div className="col-auto">
            <div className="thumbnail">
              <div className="thumbnail-icon" />
            </div>
            <div className="thumbnail">
              <div className="thumbnail-icon" />
            </div>
            <div className="thumbnail">
              <div className="thumbnail-icon" />
            </div>
            <div className="thumbnail">
              <div className="thumbnail-icon" />
            </div>
          </div>
       
        </div>
      </div>
       {/* Product Details */}
      <div className="col-lg-6">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="product-type">{t("productType")}</span>
          <i className="bi bi-heart wishlist-icon" />
        </div>
        <h1 className="product-title">{t("productNameeeeee")}</h1>
        <p className="product-description">{t("descriptionnn")}</p>
  <div className="d-flex align-items-center mb-3">
        <div className="me-3">
          {renderStars(serverRating)}
        </div>
        <div>
          <span className="fs-5 fw-bold text-dark me-2">{serverRating}</span>
          <span className="text-muted">({totalReviews} reviews)</span>
        </div>
      </div>
        <div className="price-info">
          <span className="me-2">EGP</span>
          <span className="original-price">{t("originalPrice")}</span>
          <span>{t("buying")}</span>
        </div>
        <div className="current-price">{t("priceeeeee")}</div>
         {/* Size and Color Selectors */}
        <div className="row mb-4">
          <div className="col-6">
            <label className="form-label fw-medium">{t("size")}</label>
            <select className="form-select">
              <option selected>{t("xs")}</option>
              <option value="S">{t("s")}</option>
              <option value="M">{t("m")}</option>
              <option value="XL">{t("xl")}</option>
              <option value="XXL">{t("xxl")}</option>
            </select>
          </div>
          <div className="col-6">
            <label className="form-label fw-medium">{t("color")}</label>
            <select className="form-select">
                            <option selected>{t("color")}1</option>
              <option selected>{t("color")}2</option>
              <option value="red">{t("color")}3</option>
              <option value="blue">{t("color")}4</option>
              <option value="black">{t("color")}5</option>
            </select>
          </div>
        </div>
        <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-3 w-100" style={{maxWidth: '400px', margin: '0 auto', padding: '1rem'}}>
        
        {/* Quantity Selector */}
        <div className="quantity-selector">
          <div className="input-group" style={{width: 'fit-content'}}>
            <button
              className="btn btn-outline-secondary quantity-btn"
              type="button"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #dee2e6'
              }}
            >
              <FaSortDown   />
            </button>
            
            <div 
              className="form-control text-center quantity-display"
              style={{
                width: '60px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                fontSize: '16px',
                backgroundColor: '#fff',
                border: '1px solid #dee2e6',
                borderLeft: 'none',
                borderRight: 'none'
              }}
            >
              {quantity}
            </div>
            
            <button
              className="btn btn-outline-secondary quantity-btn"
              type="button"
              onClick={increaseQuantity}
              style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #dee2e6'
              }}
            >
              <FaCaretUp   />
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          className="btn btn-primary flex-grow-1"
          onClick={addToCart}
          style={{
            minHeight: '40px',
            fontWeight: '600',
            fontSize: '14px',
            letterSpacing: '0.5px'
          }}
        >
          {t("addToCartt")}
        </button>
      </div>
      </div>
    </div>
     {/* Product Information Tabs */} 
    <div className="product-tabs">
      {/* Tab Headers */} 
      <ul className="nav nav-tabs" id="productTabs" role="tablist">
        <li className="nav-item" role="presentation">
          <button className="nav-link active" id="description-tab" data-bs-toggle="tab" data-bs-target="#description" type="button" role="tab">
            {t("descriptionTab")}
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link" id="size-guides-tab" data-bs-toggle="tab" data-bs-target="#size-guides" type="button" role="tab">
            {t("sizeGuidesTab")}
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link" id="reviews-tab" data-bs-toggle="tab" data-bs-target="#reviews" type="button" role="tab">
            {t("reviewsTab")}
          </button>
        </li>
      </ul>
       {/* Tab Content */}
      <div className="tab-content" id="productTabsContent">
        <div className="tab-pane fade show active" id="description" role="tabpanel">
          <div className="tab-content-area">
            <div className="row">
              <div className="col-md-6">
                <div className="mb-2"><strong>{t("colorLabel")}</strong></div>
                <div className="mb-2"><strong>{t("detailsLabel")}</strong></div>
                <div className="mb-2"><strong>{t("sizeLabel")}</strong></div>
                <div className="mb-2"><strong>{t("materialLabel")}</strong></div>
              </div>
              <div className="col-md-6">
                <div className="tab-image-placeholder">
                  <div className="tab-image-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-pane fade" id="size-guides" role="tabpanel">
          <div className="tab-content-area">
            <div className="row">
              
   
          <div className="col-12 col-md-6 col-lg-6">
            
            <div className="table-responsive">
              <table className="table table-bordered" style={{backgroundColor: '#f8f9fa'}}>
                <thead>
                  <tr style={{backgroundColor: '#e9ecef'}}>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("sizee")}
                    </th>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("s")}
                    </th>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("m")}
                    </th>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("l")}
                    </th>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("xl")}
                    </th>
                    <th 
                      scope="col" 
                      className="text-center fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("xxl")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td 
                      className="fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("length")}
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                  </tr>
                  <tr>
                    <td 
                      className="fw-bold text-dark p-3"
                      style={{
                        backgroundColor: '#dee2e6',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      {t("width")}
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                    <td 
                      className="text-center p-3"
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #adb5bd',
                        fontSize: '14px'
                      }}
                    >
                      
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
       
      
              <div className="col-md-6">
                <div className="tab-image-placeholder">
                  <div className="tab-image-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-pane fade" id="reviews" role="tabpanel">
          <div className="tab-content-area">
            <div className="row">
              <div className="col-md-6">
                <h5>User 1</h5>
                <p className="text-muted">Lorem ipsum dolor sit amet consectetur. Laoreet nunc est ultrices nullam amet interdum ultrices dolor. Augue integer malesuada sagittis tellus cras tellus morbi ut nec. Ultricies diam nisi vel amet volutpat at urna turpis suscipit. Et volutpat eget arcu risus nascetur amet ut.</p>
                <h5>User 2</h5>
                <p className="text-muted">Lorem ipsum dolor sit amet consectetur. Laoreet nunc est ultrices nullam amet interdum ultrices dolor. Augue integer malesuada sagittis tellus cras tellus morbi ut nec. Ultricies diam nisi vel amet volutpat at urna turpis suscipit. Et volutpat eget arcu risus nascetur amet ut.</p>
                <h5>User 3</h5>
                <p className="text-muted">Lorem ipsum dolor sit amet consectetur. Laoreet nunc est ultrices nullam amet interdum ultrices dolor. Augue integer malesuada sagittis tellus cras tellus morbi ut nec. Ultricies diam nisi vel amet volutpat at urna turpis suscipit. Et volutpat eget arcu risus nascetur amet ut.</p>
              </div>
              <div className="col-md-3">
                <div className="tab-image-placeholder">
                  <div className="tab-image-icon" />
                </div>
              </div>
                <div className="col-md-3">
                <div className="tab-image-placeholder">
                  <div className="tab-image-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   {/* Related Products */} 
    <div className="related-products my-5 text-center ">
      <div className="section-header">
        <h2 className="section-title">{t("relatedProducts")}</h2>
        <Link to="relatedProduct" className="more-link">
          {t("moreee")} <i className="mx-2"><FaArrowRight /></i> <i className="bi bi-arrow-right ms-1"></i>
        </Link>
      </div>
      <div className="row g-3 d-flex justify-content-center align-items-center">
        <div className="col-6 col-md-4 col-lg-2">
          <div className="product-card">
            <div className="product-card-image">
              <div className="image-icon" style={{width: 64, height: 48}} />
              <i className="bi bi-heart wishlist-icon" />
            </div>
            <div className="product-card-body">
              <h6 className="product-card-title">{t("productNameeeee")}</h6>
              <p className="product-card-price">{t("priceeeee")}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2">
          <div className="product-card">
            <div className="product-card-image">
              <div className="image-icon" style={{width: 64, height: 48}} />
              <i className="bi bi-heart wishlist-icon" />
            </div>
            <div className="product-card-body">
              <h6 className="product-card-title">{t("productNameeeee")}</h6>
              <p className="product-card-price">{t("priceeeee")}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2">
          <div className="product-card">
            <div className="product-card-image">
              <div className="image-icon" style={{width: 64, height: 48}} />
              <i className="bi bi-heart wishlist-icon" />
            </div>
            <div className="product-card-body">
              <h6 className="product-card-title">{t("productNameeeee")}</h6>
              <p className="product-card-price">{t("priceeeee")}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2">
          <div className="product-card">
            <div className="product-card-image">
              <div className="image-icon" style={{width: 64, height: 48}} />
              <i className="bi bi-heart wishlist-icon" />
            </div>
            <div className="product-card-body">
              <h6 className="product-card-title">{t("productNameeeee")}</h6>
              <p className="product-card-price">{t("priceeeee")}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-4 col-lg-2">
          <div className="product-card">
            <div className="product-card-image">
              <div className="image-icon" style={{width: 64, height: 48}} />
              <i className="bi bi-heart wishlist-icon" />
            </div>
            <div className="product-card-body">
              <h6 className="product-card-title">{t("productNameeeee")}</h6>
              <p className="product-card-price">{t("priceeeee")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  

</div>


  
    
    
    
    </>
  )
}
   
 

  

      
