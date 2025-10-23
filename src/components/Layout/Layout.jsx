import React, { useState } from 'react'
import styles from './Layout.module.css'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import Navving from '../Navving/Navving'

export default function Layout() {



  //  const [selectedGovernorate, setSelectedGovernorate] = useState('');
  // const [selectedCity, setSelectedCity] = useState('');

  // // Egyptian governorates and their cities
  // const egyptData = {
  //   'Cairo': ['Cairo', 'Helwan', 'Maadi', 'New Cairo', 'Nasr City', 'Shubra El Kheima', '15th of May City'],
  //   'Giza': ['Giza', '6th of October City', 'Sheikh Zayed City', 'Dokki', 'Mohandessin', 'Haram', 'Faisal'],
  //   'Alexandria': ['Alexandria', 'Borg El Arab', 'New Borg El Arab', 'Agami', 'Montaza', 'Gomrok'],
  //   'Dakahlia': ['Mansoura', 'Talkha', 'Mit Ghamr', 'Dekernes', 'Aga', 'Manzala', 'Sherbin'],
  //   'Red Sea': ['Hurghada', 'Safaga', 'Quseer', 'Marsa Alam', 'Shalatin', 'Ras Ghareb'],
  //   'Beheira': ['Damanhur', 'Kafr El Dawar', 'Rashid', 'Edko', 'Abu Hommos', 'Delengat', 'Mahmoudiyah'],
  //   'Fayoum': ['Fayoum', 'Tamiya', 'Snoras', 'Itsa', 'Yusuf El Siddiq', 'Ibshaway'],
  //   'Gharbiya': ['Tanta', 'El Mahalla El Kubra', 'Kafr El Zayat', 'Zefta', 'Samannoud', 'Qutour', 'Bassioun'],
  //   'Ismailia': ['Ismailia', 'Fayed', 'Qantara Gharb', 'Qantara Sharq', 'Abu Swear', 'Kasaseen'],
  //   'Menya': ['Minya', 'Mallawi', 'Samalut', 'Matay', 'Bani Mazar', 'Abu Qurqas', 'Maghagha', 'Deir Mawas', 'Adawa'],
  //   'Qaliubiya': ['Benha', 'Shubra El Kheima', 'Qaha', 'Obour City', 'Khanka', 'Kafr Shukr', 'Tukh'],
  //   'New Valley': ['Kharga', 'Dakhla', 'Farafra', 'Baris', 'Balat', 'Paris'],
  //   'Suez': ['Suez', 'Ain Sokhna', 'Ataqah', 'Faisal'],
  //   'Aswan': ['Aswan', 'Kom Ombo', 'Daraw', 'Nasr Al Nuba', 'Kalabsha', 'Edfu'],
  //   'Assiut': ['Assiut', 'Dayrut', 'Qusiya', 'Manfalut', 'Abnoub', 'El Badari', 'Sahel Selim', 'El Ghanayem'],
  //   'Beni Suef': ['Beni Suef', 'New Beni Suef', 'Wasta', 'Nasser', 'Ihnasiya', 'Fashn', 'Sumusta'],
  //   'Port Said': ['Port Said', 'Port Fuad', 'Al Arab', 'Zohour', 'Manakh', 'Shark'],
  //   'Damietta': ['Damietta', 'New Damietta', 'Ras El Bar', 'Faraskur', 'Zarqa', 'Kafr Saad'],
  //   'Sharkia': ['Zagazig', '10th of Ramadan City', 'Minya El Qamh', 'Bilbeis', 'Mashtool El Souk', 'Qanayat', 'Abu Hammad', 'El Husseiniya', 'Aulad Saqr', 'Kafr Saqr', 'Deirb Negm', 'Hehia'],
  //   'South Sinai': ['Sharm El Sheikh', 'Dahab', 'Nuweiba', 'Taba', 'Saint Catherine', 'Ras Sidr'],
  //   'Kafr El Sheikh': ['Kafr El Sheikh', 'Desouk', 'Foua', 'Metoubes', 'Burg El Burullus', 'Baltim', 'Masief', 'Hamoul', 'Biyala', 'Riyadh'],
  //   'Matrouh': ['Marsa Matrouh', 'El Alamein', 'Dabaa', 'Al Negila', 'Sidi Barani', 'Salloum', 'Siwa'],
  //   'Luxor': ['Luxor', 'New Luxor', 'Esna', 'Armant', 'New Tiba'],
  //   'Qena': ['Qena', 'Nag Hammadi', 'Qus', 'Luxor', 'Farshut', 'Naqada', 'Dishna', 'Abu Tesht'],
  //   'North Sinai': ['Arish', 'Sheikh Zuweid', 'Rafah', 'Bir al-Abed', 'Hasana', 'Nekhel'],
  //   'Sohag': ['Sohag', 'Akhmeem', 'Girga', 'Dar El Salaam', 'Juhayna', 'Albalyana', 'El Maragha', 'El Monshah', 'Sakolta', 'Tahta', 'El Usayrat']
  // };

  // const handleGovernorateChange = (e) => {
  //   const governorate = e.target.value;
  //   setSelectedGovernorate(governorate);
  //   setSelectedCity(''); // Reset city when governorate changes
  // };

  // const handleCityChange = (e) => {
  //   setSelectedCity(e.target.value);
  // };

  // const getAddressValue = () => {
  //   if (selectedGovernorate && selectedCity) {
  //     return `${selectedCity}, ${selectedGovernorate}`;
  //   }
  //   return '';
  // };


    


  return (
    <>


      {/* <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Address Information</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="governorate" className="form-label">
                  Governorate <span className="text-danger">*</span>
                </label>
                <select
                  id="governorate"
                  className="form-select"
                  value={selectedGovernorate}
                  onChange={handleGovernorateChange}
                >
                  <option value="">Select Governorate</option>
                  {Object.keys(egyptData).sort().map((governorate) => (
                    <option key={governorate} value={governorate}>
                      {governorate}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="city" className="form-label">
                  City <span className="text-danger">*</span>
                </label>
                <select
                  id="city"
                  className="form-select"
                  value={selectedCity}
                  onChange={handleCityChange}
                  disabled={!selectedGovernorate}
                >
                  <option value="">
                    {selectedGovernorate ? 'Select City' : 'Select Governorate First'}
                  </option>
                  {selectedGovernorate &&
                    egyptData[selectedGovernorate].map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="address1" className="form-label">
                  Address1 (Generated)
                </label>
                <input
                  type="text"
                  id="address1"
                  name="address1"
                  className="form-control"
                  value={getAddressValue()}
                  readOnly
                  placeholder="Address will appear here after selection"
                />
              </div>

              {getAddressValue() && (
                <div className="alert alert-success" role="alert">
                  <strong>Selected Address:</strong> {getAddressValue()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div> */}

   


        <Navbar/>
        <Outlet/>
        <Footer/>
      
    </>
  )
}
