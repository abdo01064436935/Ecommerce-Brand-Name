import React from 'react'
import styles from './Loader.module.css'

export default function Loader() {
  return (
    <>
        <Hourglass
        
  visible={true}
  height="80"
  width="80"
  ariaLabel="hourglass-loading"
  wrapperStyle={{}}
  wrapperClass=""
  colors={['#306cce', '#72a1ed']}
  />
      
    </>
  )
}
