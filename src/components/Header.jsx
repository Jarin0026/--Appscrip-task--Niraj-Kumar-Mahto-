import "./Header.css";
import { useState } from "react";

import logo from "../assets/Logo.png";
import search from "../assets/search-normal.png";
import heart from "../assets/heart.png";
import bag from "../assets/shopping-bag.png";
import profile from "../assets/profile.png";
import lang from "../assets/Language.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-top">
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <img src={logo} alt="logo" className="logo-img" />
        <h1 className="logo">LOGO</h1>

        <div className="icons">
          <img src={search} alt="search" />
          <img src={heart} alt="wishlist" />
          <img src={bag} alt="cart" />
          <img src={profile} alt="profile" />
          <img src={lang} alt="language" className="lang" />
        </div>
      </div>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <a href="#">SHOP</a>
        <a href="#">SKILLS</a>
        <a href="#">STORIES</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT US</a>
      </nav>
    </header>
  );
};

export default Header;
