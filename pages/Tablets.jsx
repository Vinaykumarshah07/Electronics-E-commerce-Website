import { useGetTabletsQuery } from "../Services/productsApi.js";
import "./Tablets.css";
import { useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/cartSlice.js";
import {useNavigate} from "react-router-dom";
function Tablets() {
  const { search } = useOutletContext();
  const { data, isLoading, error } = useGetTabletsQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Something went wrong!</h2>;
  const value = search.toLowerCase();
  const filteredProducts =
    value === "tablet" || value === "tablets"
      ? data.products
      : data.products.filter((tablet) =>
          tablet.title.toLowerCase().includes(value),
        );
  return (
    <div className="tablets-container">
      {filteredProducts.map((tablet) => (
        <div className="tablet-card" key={tablet.id}>
          <img src={tablet.thumbnail} alt={tablet.title} />
          <h3>{tablet.title}</h3>
          <p>$ {tablet.price}</p>
          <div className="product-buttons">
            <button
              className="cart-btn"
              onClick={() => {
                dispatch(addToCart(tablet));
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

export default Tablets;
