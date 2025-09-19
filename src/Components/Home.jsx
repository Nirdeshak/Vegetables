// import React from "react";
// import Onion from "../assets/Onion.png";
// import Tomato from "../assets/Tomato.webp";
// import Orange from "../assets/Orange.webp"
// import Corn from "../assets/Corn.webp";
// import SpongeGourd from "../assets/SpongeGourd.webp";
// import Colocasia from "../assets/Colocasia.webp";

// export default function Home() {
//   const products = [
//     { id: 1, name: "Onion", price: "₹1", qty: "500 Gm", img: Onion },
//     { id: 2, name: "Desi Tomato", price: "₹1", qty: "500 Gm", img: Tomato },
//     { id: 3, name: "Orange Nagpur", price: "₹19", qty: "500 Gm", img: Orange },
//     { id: 4, name: "Sweet Corn", price: "₹12", qty: "1 Piece", img: Corn },
//     { id: 5, name: "Sponge Gourd", price: "₹15", qty: "250 Gm", img: SpongeGourd },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//         { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
//     { id: 6, name: "Arbi-colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },

//   ];

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <div className="p-6">
//         <h2 className="text-xl font-bold mb-4">
//           Flash Deal :- Lowest Price Guaranteed
//         </h2>
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
//           {products.map((item) => (
//             <div
//               key={item.id}
//               className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
//             >
//               <img
//                 src={item.img}
//                 alt={item.name}
//                 className="w-20 h-20 object-contain"
//               />
//               <h3 className="mt-2 font-semibold">{item.name}</h3>
//               <p className="text-green-700 font-bold">{item.price}</p>
//               <p className="text-sm text-gray-600">{item.qty}</p>
//               <button className="mt-2 bg-green-700 text-white px-4 py-1 rounded-md">
//                 + ADD
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }










import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

import Onion from "../assets/Card/Onion.png";
import Tomato from "../assets/Card/Tomato.webp";
import Orange from "../assets/Card/Orange.webp";
import Corn from "../assets/Card/Corn.webp";
import SpongeGourd from "../assets/Card/SpongeGourd.webp";
import Colocasia from "../assets/Card/Colocasia.webp";
import Bhindi from "../assets/Card/Bhindi.png";
import Potato from "../assets/Card/Potato.webp";
import CApple from "../assets/Card/CustardApple.webp";
import GApple from "../assets/Card/GoldenApple.webp"; 

const NextArrow = ({ onClick }) => {
  return (
    <div
      className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
      onClick={onClick}
    >
      <FaChevronRight className="text-green-700 text-3xl rounded-full bg-white shadow-md p-1" /> 
    </div>
  );
};

const PrevArrow = ({ onClick }) => {
  return (
    <div
      className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
      onClick={onClick}
    >
      <FaChevronLeft className="text-green-700 text-3xl rounded-full bg-white shadow-md p-1" /> 
    </div>
  );
};

export default function Home() {
  const products = [
    { id: 1, name: "Onion", price: "₹1", qty: "500 Gm", img: Onion },
    { id: 2, name: "Desi Tomato", price: "₹1", qty: "500 Gm", img: Tomato },
    { id: 3, name: "Orange Nagpur", price: "₹19", qty: "500 Gm", img: Orange },
    { id: 4, name: "Sweet Corn", price: "₹12", qty: "1 Piece", img: Corn },
    { id: 5, name: "Sponge Gourd", price: "₹15", qty: "250 Gm", img: SpongeGourd },
    { id: 6, name: "Colocasia", price: "₹9", qty: "250 Gm", img: Colocasia },
    { id: 7, name: "Bhindi", price: "₹9", qty: "250 Gm", img: Bhindi },
    { id: 8, name: "Potato", price: "₹9", qty: "250 Gm", img: Potato },
    { id: 9, name: "Custard Apple", price: "₹9", qty: "250 Gm", img: CApple },
    { id: 10, name: "Golden Apple", price: "₹9", qty: "250 Gm", img: GApple },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,  
    slidesToScroll: 1,   
    autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <NextArrow />, 
    prevArrow: <PrevArrow />,  
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 640, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    ],
  };

  return (
    <div className="bg-gray-100">
      <div className="p-6 relative">
        <h2 className="text-xl font-bold mb-4">
          Flash Deal :- Lowest Price Guaranteed
        </h2>

        <Slider {...settings}>
          {products.map((item) => (
            <div key={item.id} className="p-2">
              <div className="bg-sky-200 rounded-xl shadow-md p-4 flex flex-col items-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 object-contain"
                />
                <h3 className="mt-2 font-semibold">{item.name}</h3>
                <p className="text-green-700 font-bold">{item.price}</p>
                <p className="text-sm text-gray-600">{item.qty}</p>
                <button className="mt-2 bg-green-700 text-white px-4 py-1 rounded-md">
                  + ADD
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
