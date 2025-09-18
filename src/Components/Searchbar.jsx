import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const Searchbar = () => {
    const {search, setSearch, showSearch, setShowSearch} = useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation()
    
    useEffect(() => {
        // Case-insensitive check for collection page
        if (location.pathname.toLowerCase().includes("collection")) {
            setVisible(true)
        } else {
            setVisible(false)
            // Reset search when leaving collection page
            setSearch('')
        }
    }, [location, setSearch])

    return showSearch && visible ? (
        <div className='text-center border-t border-p bg-gray-50 py-4'>
            <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-2 mx-3 rounded-full w-3/4 sm:w-1/2'>
                <input 
                    className='outline-none flex-1 bg-inherit text-sm' 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    type='text' 
                    placeholder='Search products...'
                    autoFocus
                />
                <img src={assets.search_icon} className='w-4' alt="Search" />
            </div>
            <img 
                className='cursor-pointer inline w-3 ml-2' 
                onClick={() => setShowSearch(false)} 
                src={assets.cross_icon} 
                alt="Close search"
            />
        </div>
    ) : null
}

export default Searchbar