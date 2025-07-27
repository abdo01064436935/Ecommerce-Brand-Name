import React from 'react'
import styles from './NotFound.module.css'
import NotFoundImage from "./../../assets/404.jpg"

export default function NotFound() {
  return (
    <>
        <div className="container mx-auto">
          <img src={NotFoundImage} className="w-100" alt="" />
        </div>
      
    </>
  )
}
