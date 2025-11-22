import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount }) => {
  return (
    <header>
      <div className="container">
        <div className="header-top">
          <Link to="/" className="logo">Dress Shop</Link>
          <div className="header-actions">
            <a href="#"><i className="fas fa-search"></i></a>
            <a href="#"><i className="fas fa-user"></i></a>
            <Link to="/cart">
              <i className="fas fa-shopping-bag"></i>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
