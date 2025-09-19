import React from "react";
import hero from "../assets/Hero/hero.png";
import hero1 from "../assets/Hero/hero1.png";
import hero2 from "../assets/Hero/hero2.png";


const BannerSlider = () => {
  return (
    <div>
      <div className="flex gap-4 mt-20">
        <div className="  rounded-xl flex  justify-center items-center ">
          <img src={hero} alt="hero" />
        </div>
        <div className="rounded-xl flex  justify-center items-center">
          <img src={hero1} alt="hero" />
        </div>
        <div className="rounded-xl flex  justify-center items-center">
          <img src={hero2} alt="hero" />
        </div>
      </div>
    </div>
  );
};

export default BannerSlider;
