import React, { useState } from 'react'
import styles from './MyOrdar.module.css'
import { useTranslation } from 'react-i18next';

export default function MyOrdar() {

      const { t } = useTranslation();
  

  


  


   const [orders] = useState([
    { 
      id: 1, 
      orderNumber: 105, 
      date: '3 Jul 2024', 
      itemsCount: 3, 
      invoiceValue: 100, 
      deliverySystem: 'From Store', 
      deliveryCost: 50, 
      status: 'Track' 
    },
    { 
      id: 2, 
      orderNumber: 302, 
      date: '4 Jul 2024', 
      itemsCount: 10, 
      invoiceValue: 820, 
      deliverySystem: 'Delivery', 
      deliveryCost: 80, 
      status: 'Track' 
    },
    { 
      id: 3, 
      orderNumber: 13, 
      date: '5 Jul 2024', 
      itemsCount: 5, 
      invoiceValue: 145, 
      deliverySystem: 'Delivery', 
      deliveryCost: 100, 
      status: 'Track' 
    },
    { 
      id: 4, 
      orderNumber: 54, 
      date: '6 Jul 2024', 
      itemsCount: 7, 
      invoiceValue: 654, 
      deliverySystem: 'From Store', 
      deliveryCost: 40, 
      status: 'Track' 
    },
    { 
      id: 5, 
      orderNumber: 75, 
      date: '7 Jul 2024', 
      itemsCount: 20, 
      invoiceValue: 1532, 
      deliverySystem: 'Delivery', 
      deliveryCost: 'Free', 
      status: 'Track' 
    }
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(orders.length / ordersPerPage);

  const handleTrackOrder = (orderNumber) => {
    alert(`Tracking order #${orderNumber}`);
  };



  return (
    <>
            <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12">
          {/* Header */}
          <div className="mb-4">
            <h4 className="text-dark">
              <i className="fas fa-shopping-cart me-2"></i>
              {t("myOrders")}
            </h4>
          </div>

          {/* Orders Table */}
          <div className="card shadow-sm">
            <div className="card-body p-0">
              {/* Desktop Table View */}
              <div className="d-none d-lg-block">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="px-4 py-3 text-muted small">
                          {t("no")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("orderNumber")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("date")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("itemsCount")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("invoiceValue")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("deliverySystem")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("deliveryCost")} <i className="fas fa-sort ms-1"></i>
                        </th>
                        <th className="px-4 py-3 text-muted small">
                          {t("trackOrder")} <i className="fas fa-sort ms-1"></i>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentOrders.map((order, index) => (
                        <tr key={order.id}>
                          <td className="px-4 py-3">{String(index + 1).padStart(2, '0')}</td>
                          <td className="px-4 py-3">{order.orderNumber}</td>
                          <td className="px-4 py-3">{order.date}</td>
                          <td className="px-4 py-3">{order.itemsCount}</td>
                          <td className="px-4 py-3">{order.invoiceValue}</td>
                          <td className="px-4 py-3">{order.deliverySystem}</td>
                          <td className="px-4 py-3">{order.deliveryCost}</td>
                          <td className="px-4 py-3">
                            <button 
                              className="btn btn-link text-primary p-0 text-decoration-none"
                              onClick={() => handleTrackOrder(order.orderNumber)}
                            >
                              {order.status}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="d-lg-none p-3">
                {currentOrders.map((order, index) => (
                  <div key={order.id} className="card mb-3 border-light">
                    <div className="card-body">
                      <div className="row g-2">
                        <div className="col-6">
                          <small className="text-muted">{t("myOrders")}</small>
                          <div className="fw-bold">{order.orderNumber}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">{t("date")}</small>
                          <div>{order.date}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">{t("itemss")}</small>
                          <div>{order.itemsCount} {t("itemss")}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">{t("total")}</small>
                          <div className="fw-bold">{order.invoiceValue}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">{t("delivery")}</small>
                          <div>{order.deliverySystem}</div>
                        </div>
                        <div className="col-6">
                          <small className="text-muted">{t("delivery")}</small>
                          <div>{order.deliveryCost}</div>
                        </div>
                        <div className="col-12 mt-3">
                          <button 
                            className="btn btn-primary btn-sm w-100"
                            onClick={() => handleTrackOrder(order.orderNumber)}
                          >
                            <i className="fas fa-truck me-2"></i>
                            Track Order
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-4">
              <nav aria-label="Orders pagination">
                <ul className="pagination">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button 
                      className="page-link"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                    >
                      <i className="fas fa-chevron-left"></i>
                    </button>
                  </li>
                  
                  {[...Array(totalPages)].map((_, index) => (
                    <li key={index + 1} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                      <button 
                        className="page-link"
                        onClick={() => setCurrentPage(index + 1)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                  
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button 
                      className="page-link"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>
      

    </div>
      
    </>
  )
}
