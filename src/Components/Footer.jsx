import React from 'react'
import {assets} from '../assets/assets'

const Footer = () => {
  return (
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div >

        <img src={assets.logo} alt="" className='mb-5 w-32'/>
        <p className='w-full md:w-2/3 text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum id deserunt mollitia voluptates, tempore eveniet debitis quasi eius quidem unde ullam magnam corrupti itaque sint asperiores consequatur eum quam pariatur!
        </p>
        </div>
            <div>
        <p className="text-xl font-medium mb-5">
            COMPANY

        </p>
        <ul className='flex flex-col gap-1 text-gray-500 '>
            <li>Home</li>
            <li>Delivery</li>
            <li>About Us</li>
            <li>Privacy Policy</li>
        </ul>
        </div>
        <div>
        <p className="text-xl font-medium mb-5">
            Get in Touch</p>
        <ul className='flex flex-col gap-1 text-gray-500 '>
            <li>+1-212-456-7890</li>
            <li>contact@forever.com</li>
            </ul>
        </div>
        <div className='w-full'>
            <hr className='w-full border-t border-gray-300'/>

            <p className='py-5 text-sm text-center'>Copyright 2025@ forever.com -All Right Reserved</p>

        </div>
    </div>
  )
}

export default Footer