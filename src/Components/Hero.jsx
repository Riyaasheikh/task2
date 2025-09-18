import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">
      {/* LEFT SIDE (text) */}
      <div className="w-full sm:w-1/2 flex items-center justify-center p-10 sm:py-0">
        <div className="text-[#414141]">
          {/* Bestseller line */}
          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base">OUR BESTSELLERS</p>
          </div>

          {/* Heading */}
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>
    {/* Shop now line */}
          <div className="flex items-center gap-2">
            {/* <p className="font-semibold text-sm md:text-base">SHOP NOW</p> */}
            <Link  to={`/collection`}>
        <div className="overflow-hidden">
           <button className="font-semibold text-sm md:text-base cursor-pointer">SHOP NOW</button>
        </div>
    </Link>
            <p className="w-8 md:w-11 h-[1px] bg-[#414141]"></p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (image) */}
      <div className="w-full sm:w-1/2">
        <img className="w-full" src={assets.hero_img} alt="hero" />
      </div>
    </div>
  )
}

export default Hero
