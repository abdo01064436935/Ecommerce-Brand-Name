import React, { useState } from 'react'
import styles from './MyCart.module.css'
import frame from "./../../assets/Frame 1000004228.png"
import { Link } from 'react-router-dom';
import { AiFillShopping } from 'react-icons/ai';
import { useTranslation } from 'react-i18next';

export default function MyCart() {

    const { t } = useTranslation();
  

 
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Product Name', price: 450, currency: 'LE', isHighlighted: false },
    { id: 2, name: 'Product Name', price: 450, currency: 'LE', isHighlighted: false },
    { id: 3, name: 'Product Name', price: 450, currency: 'LE', isHighlighted: true } ,
  ]);

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const toggleHighlight = (id) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, isHighlighted: !item.isHighlighted } : item
    ));
  };


  return (
    <>
            <div className=" my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          <div className="card shadow-sm">
            <div className="card-header bg-light">
              <h5 className="mb-0">
                <i className="fs-3 me-2"><AiFillShopping /></i>
                {t("cartTitle")} ({cartItems.length} {t("items")})
              </h5>
            </div>
            <div className="card-body p-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted">{t("emptyCart")}</p>
                </div>
              ) : (
                <>
                  <div className="row g-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="col-12 col-md-6 col-lg-4">
                        <div 
                          className={`card h-100 ${item.isHighlighted ? 'border-primary border-3' : 'border-light'}`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => toggleHighlight(item.id)}
                        >
                          <div className="card-body text-center p-4">
                            {/* Product Image Placeholder */}
                            <div className="mb-3">
                            <img src={frame} className="w-100" alt="" />
                            </div>
                            
                            {/* Product Details */}
                            <h6 className="card-title mb-2">{item.name}</h6>
                            <p className="card-text fw-bold text-dark mb-3">
                              {item.price} {item.currency}
                            </p>
                            
                            {/* Remove Button */}
                            <button 
                              className="btn btn-outline-danger btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeItem(item.id);
                              }}
                            >
                              <i className="fas fa-trash me-1"></i>
                              {t("remove")}
                            </button>
                          </div>
                          
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  
                  {/* Checkout Section */}
                  <div className="row mt-5">
                   <Link to="orderConfirmation">
                    <div className="col-12">
                      <div className="d-grid gap-2 col-md-6 mx-auto">
                        <button className="btn btn-secondary btn-lg py-3">
                          {t("checkOut")}
                        </button>
                      </div>
                    </div>
                   </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
    
    </div>
      
    </>
  )
}
