import React from "react";
import Button from "../../primary component/button/Button";
import {
  FaHospital,
  FaFootballBall,
  FaMobileAlt,
  FaLaptop,
} from "react-icons/fa";
import { GiClothes, GiRunningShoe } from "react-icons/gi";

const Bodytwo = () => {
  return (
    <div className="w-full h-[50vh] flex justify-center  ">
      <div className="mt-[10%] w-[90%]    ">
        <h2 className="text-3xl font-semibold font-sans">Categories</h2>

        <div className="mt-[4%] flex">
          <Button style="w-[17%] h-[10vh] ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500 scale-105 transition-all duration-300">
            <FaHospital size={50} className="text-blue-400" />
            Health and Beauty
          </Button>

          <Button style="w-[17%] h-[10vh]  ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500  hover:scale-105 transition-all duration-300">
            <GiClothes size={50} className="text-blue-400" />
            Fashion
          </Button>

          <Button style="w-[17%] h-[10vh] ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500 hover:scale-105 transition-all duration-300">
            <FaFootballBall size={50} className="text-blue-400" />
            Sport
          </Button>

          <Button style="w-[17%] h-[10vh] ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500 over:scale-105 transition-all duration-300">
            <FaLaptop size={40} className="text-blue-400" />
            Computing
          </Button>

          <Button style="w-[17%] h-[10vh] ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500  hover:scale-105 transition-all duration-300">
            <GiRunningShoe size={40} className="text-blue-400" />
            Sneakers
          </Button>

          <Button style="w-[17%] h-[10vh] ml-[3%] border-20px border flex items-center gap-2 justify-center hover:bg-orange-500  hover:scale-105 transition-all duration-300">
            <FaMobileAlt size={40} className="text-blue-400" />
            Phone
          </Button>
        </div>
      </div>
     
    </div>
  );
};

export default Bodytwo;
