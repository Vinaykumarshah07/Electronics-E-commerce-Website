import { useGetAccessoriesQuery } from "../Services/productsApi.js";
import "./Accessories.css";
import { useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/cartSlice.js";
import {useNavigate} from "react-router-dom";

function Accessories() {
  const { search } = useOutletContext();
  const { data, isLoading, error } = useGetAccessoriesQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Something went wrong!</h2>;
  const value = search.toLowerCase();
  const filteredProducts =
    value === "accessories" || value === "accessories"
      ? data.products
      : data.products.filter((accessories) =>
          accessories.title.toLowerCase().includes(value),
        );

  return (
    <div className="accessories-container">
      {filteredProducts.map((item) => (
        <div className="accessory-card" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <h3>{item.title}</h3>
          <p>$ {item.price}</p>
          <div className="product-buttons">
            <button
              className="cart-btn"
              onClick={() => {
                dispatch(addToCart(item));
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

export default Accessories;
