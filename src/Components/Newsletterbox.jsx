import React from 'react'

const Newsletterbox = () => {
    const onSubmitHandler=(event)=>{
     event.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='font-bold text-3xl'>Subscribe now $ get 20% off</p>
        <p className='text-gray-400 pt-3'>Lorem ipsum dolor sit amet consectetur text for putting and typesetting industry</p>
    <form onSubmit={onSubmitHandler} className="mt-6 w-full sm:w-1/2 flex items-center mx-auto gap-3 pl-3 border">
  <input type="email" placeholder='Enter your email' className='w-full sm:flex-1 outline:none' />
    <button className='bg-black text-white text-xs px-10 py-4 '>Subscribe</button>
    </form>
    </div>

  )
}

export default Newsletterbox