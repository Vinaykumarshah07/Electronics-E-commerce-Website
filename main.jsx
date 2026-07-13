import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./app.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Phones from "./pages/Phones.jsx";
import Tablets from "./pages/Tablets.jsx";
import Laptops from "./pages/Laptops.jsx";
import Accessories from "./pages/Accessories.jsx";
import ProductDetail from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./style.css";
import Wishlist from "./pages/Wishlist.jsx";
import SearchBar from "./components/SearchBar.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "phones",
        element: <Phones />,
      },
      {
        path: "laptops",
        element: <Laptops />,
      },
      {
        path: "accessories",
        element: <Accessories />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "wishlist",
        element: <Wishlist />,
      },
      {
        path: "Tablets",
        element: <Tablets />,
      },
      {
        path: "search",
        element: <SearchBar />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);