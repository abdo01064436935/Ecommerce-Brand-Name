import React, { useState } from 'react'
import styles from './ContactUs.module.css'
import { RiContactsLine } from 'react-icons/ri';
import { useTranslation } from 'react-i18next';

export default function ContactUs() {
      const { t } = useTranslation();
  


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    { icon: 'phone', value: '01023456789', type: 'phone' },
    { icon: 'phone', value: '01023456789', type: 'phone' },
    { icon: 'facebook', value: 'facebook.com/BrandName', type: 'social' },
    { icon: 'email', value: 'BrandName@gmail.com', type: 'email' },
    { icon: 'globe', value: 'www.BrandName.com', type: 'website' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'phone':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
        );
      case 'email':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
        );
      case 'facebook':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        );
      case 'globe':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        );
      default:
        return <span></span>;
    }}
  



  return (
    <>
            <div className=" bg-light min-vh-100 py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 col-xl-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                
                {/* Contact Us Header */}
                <div className="d-flex align-items-center mb-4">
                 <i className="fs-2"><RiContactsLine /></i>
                  <h4 className="mb-0 ms-2 fw-bold text-dark">{t("contactUs")}</h4>
                </div>

                {/* Contact Form */}
                <div>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label text-muted">{t("name")}</label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-0 bg-light"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      style={{borderRadius: '8px'}}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label text-muted">{t("email")}</label>
                    <input
                      type="email"
                      className="form-control form-control-lg border-0 bg-light"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={{borderRadius: '8px'}}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label text-muted">{t("message")}</label>
                    <textarea
                      className="form-control border-0 bg-light"
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      style={{borderRadius: '8px', resize: 'vertical'}}
                    ></textarea>
                  </div>

                  <div className="text-center mb-4">
                    <button
                      type="submit"
                      className="btn btn-lg px-5"
                      disabled={isSubmitting}
                      style={{
                        borderRadius: '25px', 
                        backgroundColor: '#d6d6d6', 
                        border: 'none',
                        color: '#666',
                        fontWeight: '500'
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                         {t("sending")}
                        </>
                      ) : (
                        `${t("send")}`
                      )}
                    </button>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="border-top pt-4">
                  <div className="row g-3">
                    {contactInfo.map((contact, index) => (
                      <div key={index} className="col-12 col-sm-6 col-lg-12 col-xl-6">
                        <div className="d-flex align-items-center">
                          <div className="text-muted me-3" style={{minWidth: '20px'}}>
                            {getIcon(contact.icon)}
                          </div>
                          <span className="text-muted small">{contact.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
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
