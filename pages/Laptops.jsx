import { useGetLaptopsQuery } from "../Services/productsApi.js";
import "./Laptops.css";
import { useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/cartSlice.js";
import {useNavigate} from "react-router-dom";
function Laptops() {
  const { search } = useOutletContext();
  const { data, isLoading, isError } = useGetLaptopsQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Something went wrong!</div>;
  const value = search.toLowerCase();
  const filteredProducts =
    value === "laptop" || value === "laptops"
      ? data.products
      : data.products.filter((laptop) =>
          laptop.title.toLowerCase().includes(value),
        );
  return (
    <div className="laptops-container">
      {filteredProducts.map((laptop) => (
        <div className="laptop-card" key={laptop.id}>
          <img src={laptop.thumbnail} alt={laptop.title} />
          <h3>{laptop.title}</h3>
          <p>$ {laptop.price}</p>
          <div className="product-buttons">
            <button
              className="cart-btn"
              onClick={() => {
                dispatch(addToCart(laptop));
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Laptops;
