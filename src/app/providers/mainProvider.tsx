"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import React, { useEffect } from "react";
import Navbar from "../_component/navbar/page";
import Footer from "../_component/footer/page";

// import "bootstrap/dist/js/bootstrap.bundle.min.js";

function MainProvider({ children }: any) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      require("bootstrap/dist/js/bootstrap");
    }
  }, []);
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default MainProvider;
