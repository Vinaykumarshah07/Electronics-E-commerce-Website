import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import "./SearchBar.css";
import { useNavigate } from "react-router-dom";

function SearchBar({ search, setSearch, closeSearch }) {
  const navigate = useNavigate();

  return (
    <div className="search-overlay">
      <div className="search-wrapper">
        <div className="search-input-box">
          <FaSearch className="search-input-icon" />

          <input
            type="text"
            placeholder="Search ElectroMart"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const value = search.toLowerCase();

                if (
                  value.includes("phone") ||
                  value.includes("iphone") ||
                  value.includes("samsung")
                ) {
                    console.log("Going to Phones Page");
                  navigate("/phones");
                } else if (
                  value.includes("laptop") ||
                  value.includes("macbook") ||
                  value.includes("lenovo")
                ) {
                  navigate("/laptops");
                } else if (value.includes("tablet") || value.includes("ipad")) {
                  navigate("/tablets");
                } else if (
                  value.includes("accessories") ||
                  value.includes("charger") ||
                  value.includes("case")
                ) {
                  navigate("/accessories");
                }

                closeSearch();
              }
            }}
          />
        </div>

        <div className="quick-links">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#">→ Smartphones</a>
            </li>
            <li>
              <a href="#">→ Laptops</a>
            </li>
            <li>
              <a href="#">→ Tablets</a>
            </li>
            <li>
              <a href="#">→ Accessories</a>
            </li>
            <li>
              <a href="#">→ Wishlist</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
