import React from "react";
import Img1 from "../assets/Hero/Img1.png";
import Img2 from "../assets/Hero/Img2.png";
import Img3 from "../assets/Hero/Img3.png";
import Img4 from "../assets/Hero/Img4.png";
import Img5 from "../assets/Hero/Img5.png";
import Img6 from "../assets/Hero/Img6.png";

export default function Categories() {
  const products = [
    { id: 1, name: "Exotic Fruits", img: Img1 },
    { id: 2, name: "Exotic Vegetable",  img: Img2 },
    { id: 3, name: "Fresh Fruts",  img: Img3 },
    { id: 4, name: "Fresh Vegetables ",  img: Img4 },
    { id: 5, name: "Leaf & Herbs ",  img: Img5 },
    { id: 6, name: "Summer Deals", img: Img6 },
  ];

  return (
    <div className="bg-gray-100 ">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4 flex justify-center">
          Categories
        </h2>
        <p className="mb-4 flex justify-center">Discover boundless choices with over 500+ handpicked products</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4  m-5">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md  flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-contain"
              />
              <h3 className="mt-2 font-semibold">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}




