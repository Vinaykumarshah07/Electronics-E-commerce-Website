// import { createRoot } from "react-dom/client";
// import "./style.css";
// import {productsApi} from "./Services/productsApi.js";


// function Card(props) {
//   const { key, title, price, image } = props;
//   return (
//     <div className="card" >
//       <img src={image} alt={title}/>
//       <div className="card-content">
//         <h3>{title}</h3>
//         <p>
//           <b>Price:</b> ${price.toFixed(2)}
//         </p>
//       </div>
//     </div>
//   );
// }
// // const container = [
// //   <div key="1">
// //     {Card({
// //       id: 1,
// //       title: "MacBook Neo",
// //       price: 999,
// //       image:
// //         "https://static0.pocketlintimages.com/wordpress/wp-content/uploads/2026/03/macbook-neo-colors.jpg",
// //     })}
// //   </div>,
// //   <div key="2">
// //     {Card({
// //       key: 2,
// //       title: "Dell XPS",
// //       price: 1299,
// //       image:
// //         "https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/n/o/notebook-db06250t-bl-copilot-pc-small_new_1.png",
// //     })}
// //   </div>,
// //   <div key="3">
// //     {Card({
// //       key: 3,
// //       title: "HP Spectre",
// //       price: 1499,
// //       image:
// //         "https://rukminim2.flixcart.com/image/2940/2940/xif0q/computer/p/o/f/-original-imahg5fuutptxygf.jpeg?q=90",
// //     })}
// //   </div>,
// //   <div key="4">
// //     {Card({
// //       key: 4,
// //       title: "Lenovo ThinkPad",
// //       price: 1199,
// //       image: "https://m.media-amazon.com/images/I/61-XXPIOivL.jpg",
// //     })}
// //   </div>,
// //   <div key="5">
// //     {Card({
// //       key: 5,
// //       title: "Asus ZenBook",
// //       price: 899,
// //       image:
// //         "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/322732_0_mliqZNpfJ.png?updatedAt=1776764624744&tr=w-1000",
// //     })}
// //   </div>,
// // ];

// const root = createRoot(document.getElementById("root"));

// // const productsApi = createApi({
// //   baseQuery: fetchBaseQuery({
// //     baseUrl: "https://dummyjson.com/",
// //   }),
// //   endpoints: (builder) => ({
// //     getSmartphones: builder.query({
// //       query: () => "products/category/smartphones",
// //     }),
// //   }),
// // });
//     const container2 = data.products.map((product) => (
//       <div key={product.id}>
//         {Card({
//           key: product.id,
//           title: product.title,
//           brand: product.brand,
//           price: product.price,
//           image: product.thumbnail,
//         })}
//       </div>
//     ));

//     console.log(container2);

//     root.render(
//       <div className="container">
//         {/* {container} */}
//         {container2}
//       </div>
//     );
  