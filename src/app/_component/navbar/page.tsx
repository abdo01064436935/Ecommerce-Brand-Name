"use client";
import { FaHeart, FaLock } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";
import { logo } from "@/app/Assets/Images";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillShopping } from "react-icons/ai";

function Navbar() {

  let pathName = usePathname();


  return (
    <>
      <nav className="navbar  navbar-expand-lg bg-whit maincolorFont  d-flex py-4 ">
        <div className="container-fluid ">
          <div className="image mx-5 d-flex justify-content-center align-items-center ">
            <div className="img pe-2 ">
              <Image src={logo} alt="" />
            </div>

            <a className="navbar-brand fw-bolder maincolorFont" href="#">
              BRAND GAME
              <p className="fw-normal colorGray ">YOUR RSLGAN HERE</p>
            </a>
          </div>

          <form className="d-flex w-50  " role="search">
            <input
              className="search form-control  w-75"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="search rounded-4" type="submit">
              Search
            </button>
          </form>
          <div className="icons  my-3 me-5  d-flex justify-content-between align-align-items-center fs-4">
            <Link href="">
                  <i>
              <AiFillShopping  />
            </i></Link>
           <Link href=""> <i>
              <FaHeart />
            </i></Link>
           <Link href=""> <i>
              <TbWorld />
            </i></Link>
         
      <div className=" ">
        <div className="d-flex justify-content-center align-items-center">
          {/* Person Icon Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-outline-black dropdown-toggle d-flex align-items-center"
              type="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className=" me-2">  <IoPerson /> </i>
              
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
            <Link href="/login">  <li className="dropdown-item">Login</li></Link>
              <Link href="/register"> <li className="dropdown-item">Register</li></Link>
            </ul>
          </div>
        </div>
      </div>
      
          </div>
        </div>
      </nav>

      <nav className="navbar navbar-expand-lg nav2 maincolor1 ">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className="collapse navbar-collapse d-flex justify-content-center align-items-center p-2"
            id="navbarNavDropdown"
          >
            <ul className="navbar-nav ">
              <li className="nav-item px-5">
                <Link className={pathName == "/" ? "active" : ""} href="/home" aria-current="page" >
                  Home
                </Link>
              </li>
              
              <li className="nav-item dropdown px-4 ">
                <Link
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Catigories
                </Link>
                <ul className="dropdown-menu ">
                  <li>
                    <Link className="dropdown-item" href="#">
                      category1
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category2
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category3
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category4
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category5
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category6
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category7
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      category8
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item px-4">
                <Link className={"link "+ (pathName == "/myOrder" ? "active" : "")} href="/myOrder">
                  My Ordar
                </Link>
              </li>
              <li className="nav-item px-4">
                <Link className={pathName == "/offers" ? "active" : ""} href="/offers">
                  Offers
                </Link>
              </li>
              <li className="nav-item px-4">
                <Link className={pathName == "/aboutUs" ? "active" : ""} href="/aboutUs">
                  About Us
                </Link>
              </li>
              <li className="nav-item px-4">
                <Link className={pathName == "/contactUs" ? "active" : ""} href="/contactUs">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
