import { useGetSmartphonesQuery } from "../Services/productsApi.js";
import "./Phone.css";
import { useOutletContext } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/cartSlice.js";
import {useNavigate} from "react-router-dom";
function Phones() {
  const { search } = useOutletContext();
  console.log("Search:", search);
  const { data, isLoading, isError } = useGetSmartphonesQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Something went wrong!</div>;
  const value = search.toLowerCase();
  const filteredProducts =
    value === "phone" || value === "phones"
      ? data.products
      : data.products.filter((phone) =>
          phone.title.toLowerCase().includes(value),
        );

  return (
    <div className="phones-container">
      {filteredProducts.map((phone) => (
        <div className="phone-card" key={phone.id}>
          <img src={phone.thumbnail} alt={phone.title} />
          <h3>{phone.title}</h3>
          <p>$ {phone.price}</p>
          <div className="product-buttons">
            <button
              className="cart-btn"
              onClick={() => {
                dispatch(addToCart(phone));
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

export default Phones;
