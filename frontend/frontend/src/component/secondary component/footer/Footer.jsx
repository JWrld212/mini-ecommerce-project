import React from 'react'
import vi from "../../../assets/images/vi.PNG"
import { FaInstagram, FaTwitter, FaFacebook, FaWhatsapp, FaGoogle } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='w-full h-[70vh] bg-black flex justify-around items-center'>
      <div className='w-[20%] h-[60vh] '>
        <div><img src={vi} alt="" /></div>
        <div className='text-white text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque culpa voluptate iusto, facilis inventore ex hic quo aperiam deserunt, consequatur temporibus officiis placeat laudantium! Quis repellat repellendus molestiae in consectetur!</div>
      </div>
      <div className='w-[20%] h-[60vh] '>
        <p className='text-3xl text-center text-white'>Product</p>
      <div className=' text-white mt-7'>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
          <p className='text-center'>Lorem ipsum</p>
      </div>
      </div>
      <div className='w-[20%] h-[60vh]  '>
        <p className='text-3xl text-white text-center'>Earnings</p>
        <p className='text-center text-white font-sans '>Become a vendor</p>
        <p className='text-center text-white font-sans'>Advertise your product</p>
        <p className='text-center text-white font-sans'>Sell on market </p>
      </div>
      <div className='w-[20%] h-[60vh] '>
        <p  className='text-3xl text-white text-center'>contact</p>
        <p className='text-center text-white font-sans'>Floyd_Hyatt@hotmail.com</p>
        <p className='text-center text-white font-sans'>100 lake Road, fort Dena 93258-6989 </p>
        <p className='text-center text-white font-sans'>(520) 388-2087 x899</p>
         <div className="flex justify-center items-center gap-5 text-white text-2xl mt-5">
        <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
        <FaTwitter className="hover:text-blue-400 cursor-pointer transition" />
        <FaFacebook className="hover:text-blue-600 cursor-pointer transition" />
        <FaWhatsapp className="hover:text-green-400 cursor-pointer transition" />
        <FaGoogle className="hover:text-red-500 cursor-pointer transition" />
      </div>
      </div>
      
    </div>
  )
}

export default Footer
