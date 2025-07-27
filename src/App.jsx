
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'

import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import Layout from './components/Layout/Layout'
import Offers from './components/Offers/Offers'
import NotFound from './components/NotFound/NotFound'
import Category from './components/Category/Category'
import Product from './components/Product/Product'
import PopularProduct from './components/PopularProduct/PopularProduct'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import ContactUs from './components/ContactUs/ContactUs'
import AboutUs from './components/AboutUs/AboutUs'
import ForgetPassword from './components/ForgetPassword/ForgetPassword'

function App() {

  let routes = createBrowserRouter([
    {
      path:"", element:<Layout/> ,children:[
        {index:true , element:<Home/>},
        {path:"offers", element:<Offers/>},
        {path:"category", element:<Category/>},
        {path:"product", element:<Product/>},
        {path:"popularProduct", element:<PopularProduct/>},
        {path:"login", element:<Login/>},
        {path:"login/register", element:<Register/>},
        {path:"register", element:<Register/>},
                {path:"contactUs", element:<ContactUs/>},
                        {path:"aboutUs", element:<AboutUs/>},
                        {path:"login/forgetPassword", element:<ForgetPassword/>},


        {path:"*", element:<NotFound/>},
      ]
    }
  ])

  return (


    <>
    <RouterProvider router={routes}></RouterProvider>
    
    </>
  )
}

export default App
