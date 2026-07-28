import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import SearchBar from "./SearchBar.jsx";
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ search, setSearch }) {
  const [MenuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>
      <nav className="navbar">
        {" "}
        <div className="logo">ElectroMart</div>{" "}
        <div className="hamburger" onClick={() => setMenuOpen(!MenuOpen)}>
          <FaBars />
        </div>{" "}
        <div className={`nav-links ${MenuOpen ? "open" : ""}`}>
          {" "}
          <Link to="/">Home</Link> <Link to="/about">About</Link>{" "}
          <Link to="/contact">Contact</Link> <Link to="/phones">Phones</Link>{" "}
          <Link to="/tablets">Tablets</Link> <Link to="/laptops">Laptops</Link>{" "}
          <Link to="/accessories">Accessories</Link>{" "}
          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
          </Link>
          <Link to="/wishlist">
            {" "}
            <FaHeart style={{ color: "red", fontSize: "24px" }} />{" "}
          </Link>{" "}
          <div ref={searchRef}>
            {" "}
            <FaSearch
              className="search-icon"
              onClick={() => setShowSearch(!showSearch)}
            />{" "}
            {showSearch && (
              <SearchBar
                search={search}
                setSearch={setSearch}
                closeSearch={() => setShowSearch(false)}
              />
            )}{" "}
          </div>{" "}
        </div>{" "}
      </nav>{" "}
    </>
  );
}
export default Navbar;
