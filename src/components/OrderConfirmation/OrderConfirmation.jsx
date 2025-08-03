import React, { useState } from 'react'
import styles from './OrderConfirmation.module.css'
import { IoIosCheckmarkCircleOutline } from 'react-icons/io';
import { GrLocation } from 'react-icons/gr';
import { LiaTruckMovingSolid } from 'react-icons/lia';
import { GoCreditCard } from 'react-icons/go';
import { useTranslation } from 'react-i18next';

export default function OrderConfirmation() {

            const { t } = useTranslation();
  


  const [selectedAddress, setSelectedAddress] = useState('address1');
  const [selectedDelivery, setSelectedDelivery] = useState('pickup');
  const [selectedPayment, setSelectedPayment] = useState('cash');
  

  const orderItems = [
    { name: 'Product Name', quantity: 1, price: '450 LE' },
    { name: 'Product Name', quantity: 1, price: '450 LE' },
    { name: 'Product Name', quantity: 1, price: '450 LE' }
  ];



  return (
    <>
         
      <div className="my-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                
                {/* Order Confirmation Header */}
                <div className="d-flex align-items-center mb-4">
                  <i className="fs-5 mx-2"><IoIosCheckmarkCircleOutline /></i>

                  <h4 className="mb-0 fw-bold">{t("orderConfirmation")}</h4>
                </div>

                {/* Order Items */}
                <div className="row g-3 mb-4">
                  {orderItems.map((item, index) => (
                    <div key={index} className="col-12 col-md-4 ">
                      <div className="card  border-0 bg-light h-100">
                        <div className="card-body text-center p-3 d-flex">
                          <div className="bg-secondary rounded mb-3 mx-auto" style={{width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                            <svg width="40" height="40" className="text-muted" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v12z"/>
                            </svg>
                          </div>
                         <div>
                           <h6 className="fw-semibold mb-1">{item.name}</h6>
                          <p className="text-muted small mb-1">{t("quantity")}: {item.quantity}</p>
                          <p className="fw-bold text-primary mb-0">{item.price}</p>
                         </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Information */}
                <div className=" g-5 mb-4 d-flex flex-column justify-content-center align-items-center">
                  <div className="col-12 col-md-6 ">
                    <div className="mb-4 d-flex justify-content-between">
                      <label className="form-label text-muted">{t("namee")}</label>
                      <div className="fw-semibold border border-gray w-75 text-center rounded-4 text-muted  ">USER NAME</div>
                    </div>
                    <div className="mb-4 d-flex justify-content-between">
                      <label className="form-label text-muted">{t("phoneNumber")}</label>
                      <div className="fw-semibold border border-gray w-75 text-center rounded-4 text-muted fw-normal ">01234567890</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="mb-4 d-flex justify-content-between">
                      <label className="form-label text-muted">{t("mobileNumber")}</label>
                      <div className="fw-semibold border border-gray w-75 text-center rounded-4 text-muted fw-normal ">01234567890</div>
                    </div>
                    <div className="mb-4 d-flex justify-content-between">
                      <label className="form-label text-muted">Promo Code</label>
                      <div className="fw-semibold border border-gray w-75 text-center rounded-4 text-muted fw-normal">BrandName2024</div>
                    </div>
                    <div className="mb-4 d-flex justify-content-between">
                      <label className="form-label text-muted">{("promoCode")}</label>
                      <div className="fw-semibold border border-gray w-75 text-center rounded-4 text-muted fw-normal">BrandName2024</div>
                    </div>
                  
                  </div>
                </div>

                {/* Order Summary */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="border-top pt-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">{t("subtotal")} (3 {t("itemsss")})</span>
                        <span className="fw-semibold">1350.00 LE</span>
                      </div>
                      <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Shipping</span>
                        <span className="text-success fw-semibold">FREE</span>
                      </div>
                      <div className="d-flex justify-content-between border-top pt-3">
                        <span className="h5 fw-bold">Total</span>
                        <span className="h5 fw-bold text-primary">1350.00 LE</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Choose Address */}
                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                   <i className="fs-5"><GrLocation /></i>
                    <h5 className="mb-0 fw-bold ms-2">Choose Address</h5>
                  </div>
                  
                  <div className="row g-2">
                    {['Address 1', 'Address 2', 'Address 3'].map((address, index) => (
                      <div key={index} className="col-12 col-md-4">
                        <div className="form-check">
                          <input 
                            className="form-check-input" 
                            type="radio" 
                            name="address" 
                            id={`address${index + 1}`}
                            value={`address${index + 1}`}
                            checked={selectedAddress === `address${index + 1}`}
                            onChange={(e) => setSelectedAddress(e.target.value)}
                          />
                          <label className="form-check-label w-100" htmlFor={`address${index + 1}`}>
                            <div className="card border-2" style={{borderColor: selectedAddress === `address${index + 1}` ? '#0d6efd' : '#dee2e6'}}>
                              <div className="card-body p-3">
                                <div className="fw-semibold">{address}</div>
                              </div>
                            </div>
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                  <i className="fs-5"><LiaTruckMovingSolid /></i>
                    <h5 className="mb-0 fw-bold ms-2">Delivery Method</h5>
                  </div>
                  
                  <div className="row g-2">
                    <div className="col-12 col-md-6">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="delivery" 
                          id="pickup"
                          value="pickup"
                          checked={selectedDelivery === 'pickup'}
                          onChange={(e) => setSelectedDelivery(e.target.value)}
                        />
                        <label className="form-check-label w-100" htmlFor="pickup">
                          <div className="card border-2" style={{borderColor: selectedDelivery === 'pickup' ? '#0d6efd' : '#dee2e6'}}>
                            <div className="card-body p-3">
                              <div className="fw-semibold">Pick up from store</div>
                              <small className="text-success">( FREE option available )</small>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="delivery" 
                          id="homeDelivery"
                          value="homeDelivery"
                          checked={selectedDelivery === 'homeDelivery'}
                          onChange={(e) => setSelectedDelivery(e.target.value)}
                        />
                        <label className="form-check-label w-100" htmlFor="homeDelivery">
                          <div className="card border-2" style={{borderColor: selectedDelivery === 'homeDelivery' ? '#0d6efd' : '#dee2e6'}}>
                            <div className="card-body p-3">
                              <div className="fw-semibold">Home delivery</div>
                              <small className="text-muted">( Started from 40LE )</small>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                   <i className="fs-5"><GoCreditCard /></i>
                    <h5 className="mb-0 ms-2 fw-bold">Payment Method</h5>
                  </div>
                  
                  <div className="row">
                    <div className="col-12">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="payment" 
                          id="cash"
                          value="cash"
                          checked={selectedPayment === 'cash'}
                          onChange={(e) => setSelectedPayment(e.target.value)}
                        />
                        <label className="form-check-label w-100" htmlFor="cash">
                          <div className="card border-2" style={{borderColor: selectedPayment === 'cash' ? '#0d6efd' : '#dee2e6'}}>
                            <div className="card-body p-3">
                              <div className="fw-semibold">Payment when receiving (Bank card / Smart wallet / Cash )</div>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="row g-3 mt-4">
                  <div className="col-12 col-md-6">
                    <button className="btn btn-outline-secondary w-100 py-3">
                      Cancel
                    </button>
                  </div>
                  <div className="col-12 col-md-6">
                    <button className="btn btn-primary w-100 py-3">
                      Confirm
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    
      
    </>
  )
}
