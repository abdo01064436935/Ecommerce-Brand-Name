import React, { useState } from 'react'
import styles from './Navving.module.css'

export default function Navving() {


  const ShoppingIcon = () => <span>🛒</span>;
const HeartIcon = () => <span>❤️</span>;
const WorldIcon = () => <span>🌐</span>;
const PersonIcon = () => <span>👤</span>;
const MenuIcon = () => <span>☰</span>;


  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleUserDropdown = () => setIsUserDropdownOpen(!isUserDropdownOpen);
  const toggleCategories = () => setIsCategoriesOpen(!isCategoriesOpen);


  return (
    <>
             <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo Section */}
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="w-10 h-10 bg-gray-300 rounded flex-shrink-0"></div>
              <a href="/" className="text-xl font-bold text-gray-900 hidden sm:block">
                BRAND GAME
                <p className="text-sm font-normal text-gray-500 leading-tight">YOUR SLOGAN HERE</p>
              </a>
            </div>

            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 h-full px-6 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <a href="/cart" className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ShoppingIcon />
              </a>
              <a href="/wishlist" className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <HeartIcon />
              </a>
              <a href="/language" className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <WorldIcon />
              </a>
              
              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleUserDropdown}
                  className="flex items-center p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <PersonIcon />
                  <span className="ml-1">▼</span>
                </button>
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <a
                      href="/login"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserDropdownOpen(false)}
                    >
                      Login
                    </a>
                    <a
                      href="/register"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserDropdownOpen(false)}
                    >
                      Register
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            >
              <MenuIcon />
            </button>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="search"
                placeholder="Search..."
                className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 text-sm"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Navigation */}
      <nav className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center items-center py-3">
            <div className="flex space-x-8">
              <a href="/" className="hover:text-blue-200 transition-colors px-3 py-2">
                Home
              </a>
              
              {/* Categories Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleCategories}
                  className="hover:text-blue-200 transition-colors px-3 py-2 flex items-center"
                >
                  Categories <span className="ml-1">▼</span>
                </button>
                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <a
                        key={num}
                        href={`/category${num}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsCategoriesOpen(false)}
                      >
                        Category {num}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              
              <a href="/myOrder" className="hover:text-blue-200 transition-colors px-3 py-2">
                My Orders
              </a>
              <a href="/offers" className="hover:text-blue-200 transition-colors px-3 py-2">
                Offers
              </a>
              <a href="/aboutUs" className="hover:text-blue-200 transition-colors px-3 py-2">
                About Us
              </a>
              <a href="/contactUs" className="hover:text-blue-200 transition-colors px-3 py-2">
                Contact Us
              </a>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-blue-500">
              <div className="flex flex-col space-y-2">
                <a
                  href="/"
                  className="block px-4 py-2 hover:bg-blue-700 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </a>
                
                {/* Mobile Categories */}
                <div>
                  <button
                    onClick={toggleCategories}
                    className="w-full text-left px-4 py-2 hover:bg-blue-700 rounded transition-colors flex justify-between items-center"
                  >
                    Categories <span>{isCategoriesOpen ? '▲' : '▼'}</span>
                  </button>
                  {isCategoriesOpen && (
                    <div className="ml-4 mt-2 space-y-1">
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <a
                          key={num}
                          href={`/category${num}`}
                          className="block px-4 py-2 text-sm hover:bg-blue-700 rounded transition-colors"
                          onClick={() => {setIsMenuOpen(false); setIsCategoriesOpen(false);}}
                        >
                          Category {num}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                
                <a
                  href="/myOrder"
                  className="block px-4 py-2 hover:bg-blue-700 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Orders
                </a>
                <a
                  href="/offers"
                  className="block px-4 py-2 hover:bg-blue-700 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Offers
                </a>
                <a
                  href="/aboutUs"
                  className="block px-4 py-2 hover:bg-blue-700 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About Us
                </a>
                <a
                  href="/contactUs"
                  className="block px-4 py-2 hover:bg-blue-700 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </a>

                {/* Mobile Icons */}
                <div className="flex justify-around pt-4 border-t border-blue-500 mt-4">
                  <a href="/cart" className="p-3 hover:bg-blue-700 rounded transition-colors">
                    <ShoppingIcon />
                  </a>
                  <a href="/wishlist" className="p-3 hover:bg-blue-700 rounded transition-colors">
                    <HeartIcon />
                  </a>
                  <a href="/language" className="p-3 hover:bg-blue-700 rounded transition-colors">
                    <WorldIcon />
                  </a>
                  <div className="relative">
                    <button
                      onClick={toggleUserDropdown}
                      className="p-3 hover:bg-blue-700 rounded transition-colors"
                    >
                      <PersonIcon />
                    </button>
                    {isUserDropdownOpen && (
                      <div className="absolute right-0 bottom-full mb-2 w-32 bg-white rounded-md shadow-lg border border-gray-200">
                        <a
                          href="/login"
                          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => {setIsUserDropdownOpen(false); setIsMenuOpen(false);}}
                        >
                          Login
                        </a>
                        <a
                          href="/register"
                          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => {setIsUserDropdownOpen(false); setIsMenuOpen(false);}}
                        >
                          Register
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      
    </>
  )
}
