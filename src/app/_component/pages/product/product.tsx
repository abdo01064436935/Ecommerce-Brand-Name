import { frame } from "@/app/Assets/Images";
import Image from "next/image";
import React from "react";
import { FaCaretUp, FaHeart, FaSortDown } from "react-icons/fa";
import { IoIosStar, IoIosStarOutline } from "react-icons/io";
import { IoHeartSharp } from "react-icons/io5";

export default function ProductComponent() {
  return (
    <>
      <div className="container">
        <div className="row    bg-dark">
          <div className="col-md-6 bg-red my-5 ">
            <div className="dom  d-flex    bg-info ">
              <div className="bigImage  bg-warning  mx-5  ">
                <Image className="IMG rounded-4" src={frame} alt="" />
              </div>
              <div className="">
                <div className="smallImages ">
                  <div className="image1 py-1">
                    <Image className="IMG rounded-4" src={frame} alt="" />
                  </div>
                </div>
                <div className="smallImages ">
                  <div className="image1 py-1">
                    <Image className="IMG" src={frame} alt="" />
                  </div>
                </div>
                <div className="smallImages ">
                  <div className="image1 py-1">
                    <Image className="IMG" src={frame} alt="" />
                  </div>
                </div>
                <div className="smallImages ">
                  <div className="image1 py-1">
                    <Image className="IMG" src={frame} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 bg-red   ">
            <div className="caption w-50 bg-info">
              <div className="position-relative">
                <p className="m-0 ">Product type</p>
                <h3>Product Name</h3>
                <i className="iconStarProduct position-absolute fs-2">
                  <IoHeartSharp />
                </i>
              </div>

              <p className="PrductP">
               Lorem ipsum dolor sit amet consectetur.
Iaculis tortor magna aliquam penatibus et posuere tellus nulla duis.
Imperdiet morbi nibh a mi est. Id amet ac pellentesque amet ac vel semper. 
              </p>
              <div className="d-flex">
               <div>
                 <i>
                  <IoIosStar />
                </i>
                <i>
                  <IoIosStar />
                </i>
                <i>
                  <IoIosStar />
                </i>
                <i>
                  <IoIosStar className="iconStar" />
                </i>
                <i>
                  <IoIosStar className="iconStar" />
                </i>
               </div>
               <p className="mx-2 ">3.9  500+Buying</p>
              </div>

              <h3 >450 LE</h3>

              <div className="d-flex j">
                <div>
<div className="btn-group rounded-5 me-5 ">
  <button type="button" className="btn btn-secondary">Size</button>
  <button type="button" className="btn btn-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
    <span className="visually-hidden">Toggle Dropdown</span>
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#">XS</a></li>
    <li><a className="dropdown-item" href="#">S</a></li>
    <li><a className="dropdown-item" href="#">M</a></li>
     <li><a className="dropdown-item" href="#">L</a></li>
    <li><a className="dropdown-item" href="#">XL</a></li>
    <li><a className="dropdown-item" href="#">XXL</a></li>
  </ul>
</div>

                </div>
                  <div>
<div className="btn-group rounded-5  ">
  <button type="button" className="btn btn-secondary">Color</button>
  <button type="button" className="btn btn-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
    <span className="visually-hidden">Toggle Dropdown</span>
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#">Color1</a></li>
    <li><a className="dropdown-item" href="#">Color2</a></li>
    <li><a className="dropdown-item" href="#">Color3</a></li>
        <li><a className="dropdown-item" href="#">Color4</a></li>
    <li><a className="dropdown-item" href="#">Color5</a></li>
    <li><a className="dropdown-item" href="#">Color6</a></li>
  </ul>
</div>

                </div>
              </div>

              <div className="d-flex">
<div>
    <button type="button" className="btn btn-secondary px-4 my-3"> <i className="me-2"><FaSortDown /></i> 1 <i className="ms-2"><FaCaretUp /></i> </button>
</div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
