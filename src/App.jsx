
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
import MyOrdar from './components/MyOrdar/MyOrdar'
import RelatedProduct from './components/RelatedProduct/RelatedProduct'
import MyCart from './components/MyCart/MyCart'
import OrderConfirmation from './components/OrderConfirmation/OrderConfirmation'
import MyWishlist from './components/MyWishlist/MyWishlist'
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';
import { useEffect } from 'react'
import Cookies from 'js-cookie'



i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
  
    fallbackLng: "en",
    detection:{
      order: ['cookie','htmlTag', 'localStorage', 'sessionStorage', 'navigator', 'path', 'subdomain'],
      caches:["cookie"],
      backend:{
        loadPath: '/locale/{{lng}}/translation.json',
      }
    }

  });

function App() {

    const { t } = useTranslation();
    
  

  const lng = Cookies.get("i18next") || "en";

  useEffect(() => {
   window.document.dir = i18n.dir();
  }, [lng]);

    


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
        {path:"myOrder", element:<MyOrdar/>},
        {path:"aboutUs", element:<AboutUs/>},
        {path:"myCart", element:<MyCart/>},
        {path:"myWishlist", element:<MyWishlist/>},
        {path:"myCart/orderConfirmation", element:<OrderConfirmation/>},
        {path:"product/relatedProduct", element:<RelatedProduct/>},
         {path:"login/forgetPassword", element:<ForgetPassword/>},


        {path:"*", element:<NotFound/>},
      ]
    }
  ])

  return (


    <>
    <h1>{t("Welcome to React")}</h1>
    <RouterProvider router={routes}></RouterProvider>
    
    </>
  )
}

export default App
