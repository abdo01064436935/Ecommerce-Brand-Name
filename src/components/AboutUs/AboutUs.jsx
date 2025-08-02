import React from 'react'
import styles from './AboutUs.module.css'
import { BsExclamationCircle } from 'react-icons/bs'

export default function AboutUs() {
  return (
    <>
        <div className="container p-5">
          <div>
           <div className="caption d-flex">
             <i className="mx-2"><BsExclamationCircle /></i>
            <h4>About Us</h4>
           </div>
           <h3 className="mt-4">WHO is “brand NAME” ?</h3>
           <div className="w-25">
            <h4 className="text-muted">Lorem ipsum dolor sit amet consectetur. </h4>
           </div>
           
           <div className="w-75">
                       <p>Lorem ipsum dolor sit amet consectetur. Praesent consectetur neque erat sem. Adipiscing risus lectus id fusce elit nulla nunc varius dolor. Ipsum diam nulla viverra mollis vitae tristique fusce nec placerat. Vitae pellentesque venenatis et pulvinar feugiat proin nisl in. Varius hendrerit molestie hendrerit pellentesque tortor sed nibh. Donec accumsan mauris fringilla arcu diam felis nulla etiam egestas. Mauris fermentum tellus neque fusce velit fames velit. Sagittis nulla odio maecenas tempor. Sem a id laoreet sed ornare. Eu nullam eget elementum urna sit senectus aliquam eget. Fermentum consequat tincidunt molestie tellus ultrices sit lectus. Volutpat curabitur nisi arcu ac sed sit scelerisque tempus cras. Maecenas ornare euismod vestibulum nulla luctus ac magna et porttitor. Vitae interdum laoreet sit sed sed elementum.</p>
 
           </div>
          </div>
        </div>
      
    </>
  )
}
