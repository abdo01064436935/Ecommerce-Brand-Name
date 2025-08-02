import React, { useState } from 'react'
import styles from './PersonalData.module.css'
import frame from "./../../assets/Frame 1000004228.png"
import { BsDatabaseFill } from 'react-icons/bs';


export default function PersonalData() {


  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({
    username: 'USER NAME',
    name: 'Name',
    email: 'Username@gmail.com',
    nationalId: '301023456789999',
    phoneNumber: '01023456789',
    location: 'Egypt',
    city: 'Mansoura',
    address: 'Address'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    document.getElementById('profileImageInput').click();
  };



  return (
    <>
            <div className="container bg-light min-vh-100 py-4 my-5 d-flex flex-column justify-content-center align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                
                {/* Personal Data Header */}
                <div className="d-flex align-items-center mb-4">
                <i className="fs-5"><BsDatabaseFill /></i>
                  <h4 className="mb-0 ms fw-bold text-dark">Personal Data</h4>
                </div>

                <div className="">
                  {/* Profile Image Section */}
                  <div className="col-12 col-md-4 mb-4  m-auto bg-warning">
                   <img src={frame} className="w-100"  alt="" />
                  </div>

                  {/* Form Fields Section */}
                  <div className="col-12 col-md-8 m-auto">
                    <div className="row g-3">
                      
                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">User Name</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="username"
                          value={formData.username}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">Name</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">E-mail</label>
                        <input
                          type="email"
                          className="form-control border-0 bg-light"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">National ID</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="nationalId"
                          value={formData.nationalId}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">Phone Number</label>
                        <input
                          type="tel"
                          className="form-control border-0 bg-light"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">Location</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">City</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label text-muted">Address</label>
                        <input
                          type="text"
                          className="form-control border-0 bg-light"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          style={{borderRadius: '8px'}}
                        />
                      </div>

                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {/* <div className="row mt-5">
                  <div className="col-12">
                    <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                      <button className="btn btn-outline-secondary px-4 py-2">
                        Cancel
                      </button>
                      <button className="btn btn-primary px-4 py-2">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div> */}

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      
    </>
  )
}
