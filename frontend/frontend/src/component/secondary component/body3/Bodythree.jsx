import React, { useRef, useState, useEffect } from "react";
import ProductCard from "../../primary component/card/ProductCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import joe from "../../../assets/images/blackfriday.PNG";
import img1 from "../../../assets/images/tempsnip.png";
import img2 from "../../../assets/images/shoe.jpg";
import img3 from "../../../assets/images/woman.jpg";
import img4 from "../../../assets/images/mack.jpg";
import img5 from "../../../assets/images/saveup.jpg";
import img6 from "../../../assets/images/shoe.jpg";
import Button from "../../primary component/button/Button";
import { FaShoppingCart } from "react-icons/fa";
import Input from "../../primary component/input/Input";

const Bodythree = () => {
  const topSalesRef = useRef(null);
  const newGadgetRef = useRef(null);

  const [topSalesScroll, setTopSalesScroll] = useState({
    start: true,
    end: false,
  });
  const [newGadgetScroll, setNewGadgetScroll] = useState({
    start: true,
    end: false,
  });

  const checkScroll = (ref, setState) => {
    if (ref.current) {
      const { scrollLeft, scrollWidth, clientWidth } = ref.current;
      setState({
        start: scrollLeft <= 0,
        end: scrollLeft + clientWidth >= scrollWidth - 5, // tolerance
      });
    }
  };

  const scroll = (ref, direction, setState) => {
    if (ref.current) {
      const scrollAmount = 320;
      ref.current.scrollBy({
        left: direction === "next" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(() => checkScroll(ref, setState), 300); // check after scroll
    }
  };

  useEffect(() => {
    checkScroll(topSalesRef, setTopSalesScroll);
    checkScroll(newGadgetRef, setNewGadgetScroll);
  }, []);

  return (
    <div className="w-full">
      {/* Top Sales Section */}
      <div className="px-5">
        <h2 className="text-3xl font-semibold font-sans">Top Sales</h2>

        <div className="relative mt-5">
          <button
            onClick={() => scroll(topSalesRef, "prev", setTopSalesScroll)}
            disabled={topSalesScroll.start}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow 
              ${
                topSalesScroll.start
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-gray-200"
              }`}
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll(topSalesRef, "next", setTopSalesScroll)}
            disabled={topSalesScroll.end}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow 
              ${
                topSalesScroll.end
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-gray-200"
              }`}
          >
            <FaChevronRight />
          </button>

          <div
            ref={topSalesRef}
            className="flex gap-5 overflow-hidden scroll-smooth"
            onScroll={() => checkScroll(topSalesRef, setTopSalesScroll)}
          >
            {Array(12)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="min-w-[300px] max-w-[300px] flex-shrink-0"
                >
                  <ProductCard
                    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR70lw1xuYN_tH8NZZpxYuZBYYPoBdi4tglrUHfjDRjh96fiDek8_lRndBPlcso1jX1cac&usqp=CAU"
                    name="Wireless Headphones"
                    vendor="Sony"
                    rating={4.7}
                    inStock={true}
                    price={2000}
                    oldPrice={3000}
                  />
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* New Gadgets Section */}
      <div className="px-5 mt-[5%]">
        <h2 className="text-3xl font-semibold font-sans">
          New Gadget Collection
        </h2>

        <div className="relative mt-5">
          <button
            onClick={() => scroll(newGadgetRef, "prev", setNewGadgetScroll)}
            disabled={newGadgetScroll.start}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow 
              ${
                newGadgetScroll.start
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll(newGadgetRef, "next", setNewGadgetScroll)}
            disabled={newGadgetScroll.end}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow 
              ${
                newGadgetScroll.end
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
          >
            <FaChevronRight />
          </button>

          <div
            ref={newGadgetRef}
            className="flex gap-5 overflow-hidden scroll-smooth"
            onScroll={() => checkScroll(newGadgetRef, setNewGadgetScroll)}
          >
            {Array(12)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="min-w-[300px] max-w-[300px] flex-shrink-0"
                >
                  <ProductCard
                    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR70lw1xuYN_tH8NZZpxYuZBYYPoBdi4tglrUHfjDRjh96fiDek8_lRndBPlcso1jX1cac&usqp=CAU"
                    name="Wireless Headphones"
                    vendor="Sony"
                    rating={4.7}
                    inStock={true}
                    price={2000}
                    oldPrice={3000}
                  />
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="w-full h-[80vh] mt-7">
        <img className="w-full h-full object-cover" src={joe} alt="" />
      </div>
      <div className="mt-[3%]">
        <p className="text-3xl font-semibold pl-9">Explore More</p>
        <div className="flex justify-center">
          <div className="w-[90%] h-[130vh]  grid grid-cols-3 gap-5 place-items-center mx-auto">
            <div
              className="w-[90%] h-[60vh] bg-cover bg-center rounded-xl shadow-lg flex flex-col justify-between p-6 text-gray-400"
              style={{ backgroundImage: `url(${img1})` }}
            >
            
              <p className="text-3xl w-[10%] font-semibold font-sans">
                Clearance Sales
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>

            <div
              className="w-[90%] h-[60vh] bg-cover bg-center flex flex-col justify-between p-6 text-gray-400 rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${img2})` }}
            >
               <p className="text-3xl w-[10%] font-semibold font-sans">
                Sneakers Deal
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>

            <div
              className="w-[90%] h-[60vh] bg-cover bg-center flex flex-col justify-between p-6 text-gray-400 rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${img3})` }}
            > 
             <p className="text-3xl  font-semibold font-sans">
                Best Deals
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>

            <div
              className="w-[90%] h-[60vh] bg-cover bg-center  flex flex-col justify-between p-6 text-gray-400 rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${img4})` }}
            >
               <p className="text-3xl w-[70%] font-semibold font-sans">
                Computing and Gadget
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>
            <div
              className="w-[90%] h-[60vh] bg-cover bg-center  flex flex-col justify-between p-6 text-gray-400 rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${img5})` }}
            >
               <p className="text-3xl  font-semibold font-sans">
                Black Friday
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>
            <div
              className="w-[90%] h-[60vh] bg-cover bg-center  flex flex-col justify-between p-6 text-gray-400 rounded-xl shadow-lg"
              style={{ backgroundImage: `url(${img6})` }}
            >
               <p className="text-3xl w-[60%] font-semibold font-sans">
                5000 Naira Market
              </p>

            
              <div className="flex justify-center mb-2">
                <Button
                  text={
                    <span className="flex items-center justify-center gap-2">
                      Shop now
                      <FaShoppingCart className="text-lg" />
                    </span>
                  }
                  style={
                    "w-[50%] text-gray-200 bg-black h-[5vh] rounded-md hover:bg-gray-800"
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[60vh] bg-red-200 flex justify-around mt-8 items-center ">
        <div className="w-[30%] h-[50vh] bg-white  "></div>
        <div className="w-[45%] ">
          <p className="text-2xl font-sans">Compare Product price </p>
          <p className="font-sans">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Enim officia excepturi, unde distinctio sit maxime non alias eaque quae, provident ad reiciendis eveniet sequi totam labore tempora voluptate quidem voluptates?</p>
        <div className="flex justify-between">
           <Input placeholder="Product Name....... " className="bg-gray-100 w-[70%]" />
           <Button style={"bg-black text-gray-200 w-[20%] cursor-pointer hover:bg-gray-300 hover:text-black font-sans"} text={"view prices"} />
        </div>
        </div>
      </div>
      <div className="w-full h-[60vh] flex justify-center  items-center">
        <div className="w-[50%] h-[30vh]">
                  <p className="text-3xl font-sans text-center">Subscribes to Newletter</p>
                  <p className="font-sans text-center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illo recusandae aliquid quae et excepturi. Distinctio odit enim similique fugiat sapiente impedit, rerum veniam commodi doloribus obcaecati veritatis sit recusandae dignissimos.</p>

                  <div className="flex justify-center pt-9">
           <Input placeholder="Email Address " className="bg-gray-300 w-[50%]" />
           <Button style={"bg-black text-gray-200 ml-8 w-[20%] cursor-pointer hover:bg-gray-300 hover:text-black font-sans"} text={"subscribe"} />
        </div>
        </div>
      </div>
    </div>
  );
};

export default Bodythree;
