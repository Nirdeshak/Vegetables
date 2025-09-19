
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import pineapple from "../assets/Card2/pineapple.webp";
import banana from "../assets/Card2/banana.webp";
import chiku from "../assets/Card2/chiku.webp";
import coconutHusk from "../assets/Card2/coconutHusk.webp";
import dragonfruit from "../assets/Card2/dragonfruit.webp";
import kiwi from "../assets/Card2/kiwi.png";
import mosambi from "../assets/Card2/mosambi.webp";
import pomegranate from "../assets/Card2/pomegranate.png";
import watermelon from "../assets/Card2/watermelon.webp"; 
import papaya from "../assets/Card2/papaya.webp";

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

export default function Card2() {
  const products = [
    { id: 1, name: "PineApple", price: "₹1", qty: "500 Gm", img: pineapple },
    { id: 2, name: "Banana", price: "₹1", qty: "500 Gm", img: banana },
    { id: 3, name: "Chiku", price: "₹19", qty: "500 Gm", img: chiku },
    { id: 4, name: "Coconut Husk", price: "₹12", qty: "1 Piece", img: coconutHusk },
    { id: 5, name: "Dragon Fruit", price: "₹15", qty: "250 Gm", img: dragonfruit },
    { id: 6, name: "Kiwi", price: "₹9", qty: "250 Gm", img: kiwi },
    { id: 7, name: "Mosambi", price: "₹9", qty: "250 Gm", img: mosambi },
    { id: 8, name: "Papaya", price: "₹9", qty: "250 Gm", img: papaya },
    { id: 9, name: "Pomegranate", price: "₹9", qty: "250 Gm", img: pomegranate },
    { id: 10, name: "Watermelon", price: "₹9", qty: "250 Gm", img: watermelon },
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
         Deal Of The Day
        </h2>

        <Slider {...settings}>
          {products.map((item) => (
            <div key={item.id} className="p-2">
              <div className="bg-sky-200 rounded-xl shadow-md flex flex-col items-center">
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
