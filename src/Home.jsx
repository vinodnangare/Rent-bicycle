import React from 'react'
import {Link} from 'react-router'
import Navbar from './Navbar'
import FeaturesCard from './FeaturesCard'
function Home() {
  return (
      <>
       <Navbar />
        <FeaturesCard />
       </>
  )
}

export default Home