import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Layout from "./components/Layout/Layout";
import Offers from "./components/Offers/Offers";
import NotFound from "./components/NotFound/NotFound";
import Category from "./components/Category/Category";
import Product from "./components/Product/Product";
import PopularProduct from "./components/PopularProduct/PopularProduct";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import ContactUs from "./components/ContactUs/ContactUs";
import AboutUs from "./components/AboutUs/AboutUs";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";
import MyOrdar from "./components/MyOrdar/MyOrdar";
import RelatedProduct from "./components/RelatedProduct/RelatedProduct";
import MyCart from "./components/MyCart/MyCart";
import OrderConfirmation from "./components/OrderConfirmation/OrderConfirmation";
import MyWishlist from "./components/MyWishlist/MyWishlist";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";
import { useEffect, useState } from "react";
import cookies from "js-cookie";
import ConfirmEmail from "./components/ConfirmEmail/ConfirmEmail";
import PersonalData from "./components/PersonalData/PersonalData";
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes";
import VerificationCode from "./components/VerificationCode/VerificationCode";
import NewPassword from "./components/NewPassword/NewPassword";

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
    fallbackLng: "en",
    detection: {
      order: [
        "cookie",
        "htmlTag",
        "localStorage",
        "sessionStorage",
        "navigator",
        "path",
        "subdomain",
      ],
      caches: ["cookie"],
    },
    backend: {
      loadPath: "/locale/{{lng}}/translation.json",
    },
  });

function App() {



   const [currentLang, setCurrentLang] = useState(
    cookies.get("i18next") || i18n.language || "en"
  );

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  useEffect(() => {
    // Listen for language changes and update state
    const handleLanguageChange = (lng) => {
      setCurrentLang(lng);
    };

    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);




  // const lng = cookies.get("i18next") || "en";
  // const lng = i18n.language;

  // useEffect(() => {
  //   window.document.dir = i18n.dir()
  // }, [lng]);



  let routes = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <ProtectedRoutes><Home /></ProtectedRoutes>  },
        { path: "offers", element: <ProtectedRoutes><Offers /></ProtectedRoutes>  },
        { path: "category", element: <ProtectedRoutes><Category /></ProtectedRoutes>  },
        { path: "product", element: <ProtectedRoutes><Product /></ProtectedRoutes>  },
        { path: "popularProduct", element: <ProtectedRoutes><PopularProduct /></ProtectedRoutes>  },
        { path: "login", element: <Login /> },
        { path: "login/register", element: <Register /> },
        { path: "register", element: <Register /> },
        { path: "contactUs", element: <ProtectedRoutes><ContactUs /></ProtectedRoutes> },
        { path: "myOrder", element: <ProtectedRoutes><MyOrdar /></ProtectedRoutes>},
        { path: "aboutUs", element: <ProtectedRoutes><AboutUs /></ProtectedRoutes>  },
        { path: "myCart", element: <ProtectedRoutes><MyCart /></ProtectedRoutes> },
        { path: "myWishlist", element: <ProtectedRoutes><MyWishlist /></ProtectedRoutes>  },
        { path: "personalData", element: <ProtectedRoutes><PersonalData /></ProtectedRoutes> },
        { path: "confirmEmail", element: <ConfirmEmail />},
        { path: "newPassword", element: <NewPassword />},
        { path: "verificationCode", element: <VerificationCode />},
        { path: "myCart/orderConfirmation", element: <ProtectedRoutes><OrderConfirmation /></ProtectedRoutes>  },
        { path: "product/relatedProduct", element: <ProtectedRoutes><RelatedProduct /></ProtectedRoutes>  },
        { path: "login/forgetPassword", element: <ForgetPassword />  },

        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  );
}

export default App;
