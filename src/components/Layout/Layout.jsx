import React from 'react'
import styles from './Layout.module.css'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import Navving from '../Navving/Navving'

export default function Layout() {
  return (
    <>
        <Navbar/>
        <Outlet/>
        <Footer/>
      
    </>
  )
}
