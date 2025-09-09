import React from "react";
import { Link } from "react-router-dom";
import "../css/header.css";
import { ChevronDown, Search, Heart, ShoppingBag } from "lucide-react";

const Header = () => {
  const cartItemCount = 1;

  return (
    <header className="header">
      {/* Top Banner */}
   

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="main-nav-inner">
          {/* Logo */}
          <div className="logo">
            <Link to="/">
              <img src="./imagesss/adidas logo.jpg" alt="Logo" />
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="nav-links">
            <Link to="/shop/Shoes">SHOES</Link>
            <Link to="/shop/Men">MEN</Link>
            <Link to="/shop/Women">WOMEN</Link>
            <Link to="/shop/Kids">KIDS</Link>
            <Link to="/shop/Sports" className="highlight">
              SPORTS & LIFESTYLE
            </Link>
            <Link to="/shop/Outlet" className="sale">
              OUTLET
            </Link>
          </nav>

          {/* Right Side */}
          <div className="right-side">
            {/* Utility Links */}
            <div className="utility-links">
              <Link to="#">Help</Link>
              <Link to="#">Orders & Returns</Link>
              <Link to="#">Sign Up</Link>
              <Link to="#">Log In</Link>
            </div>

            {/* Search Box */}
            <div className="search-box">
              <input type="text" placeholder="Search" />
              <Search className="search-icon" size={18} />
            </div>

            {/* Icons */}
            <div className="icons">
              <Heart className="icon" />
              <div className="cart">
                <ShoppingBag className="icon" />
                {cartItemCount > 0 && (
                  <span className="cart-badge">{cartItemCount}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
