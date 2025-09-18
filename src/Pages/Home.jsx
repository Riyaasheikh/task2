import React from 'react'
import Hero from '../Components/Hero'
import LatestCollection from '../Components/LatestCollection'
import BestSeller from '../Components/BestSeller'
import OurPolicies from '../Components/OurPolicies'
import Newsletterbox from '../Components/Newsletterbox'
// import Footer from '../Components/Footer'


const Home = () => {
  return (
    <div>
      <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <OurPolicies/>
      <Newsletterbox/>
    </div>
  )
}

export default Home