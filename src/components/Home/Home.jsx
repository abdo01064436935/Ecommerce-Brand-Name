import React from 'react'
import styles from './Home.module.css'
import BrowseByCat from '../browseByCat/browseByCat'
import ImageSlider from '../imageSlider/imageSlider'
import PopProductAndOffers from '../PopProductAndOffers/PopProductAndOffers'

export default function Home() {
  return (
    <>
        <BrowseByCat/>
        <ImageSlider/>
        <PopProductAndOffers/>
      
    </>
  )
}
