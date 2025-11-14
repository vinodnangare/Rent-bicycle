import React from 'react'
import img1 from './icons/img2.jpg';
import FeaturesCard from './FeaturesCard';
function Hero() {
  return (
    <>
    <div>
        <p  className='text-center mt-10 '> 
          <span className='text-4xl font-bold text-center text-gray-500'>Welcome to Cycle Rent</span> <br />
  </p>
        
            
      
        <img src={img1} className='h-[350px] m-auto'></img>
          <p className='text-center text-2xl font-semibold mt-9 mb-6 leading-10'>
         
          Cycle rent service, highlighting the <span className='bg-green-400 p-2'>ease</span> of use, variety of <span className='bg-pink-200 p-2'>cycles available</span>, and the convenience of renting a cycle for short or long durations. Emphasize the benefits of cycling for health and the environment, and encourage users to explore the service.  

</p>
 </div>
   
    </>
  )
}

export default Hero