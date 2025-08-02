import React from 'react'
import styles from './Home.module.css'
import BrowseByCat from '../browseByCat/browseByCat'
import ImageSlider from '../imageSlider/imageSlider'
import PopProductAndOffers from '../PopProductAndOffers/PopProductAndOffers'
import PersonalData from '../PersonalData/PersonalData'
import OrderConfirmation from '../OrderConfirmation/OrderConfirmation'

export default function Home() {
  return (
    <>
        <BrowseByCat/>
        <ImageSlider/>
        <PopProductAndOffers/>
        <PersonalData/>
        <OrderConfirmation/>
      
    </>
  )
}
