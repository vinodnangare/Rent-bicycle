import React from 'react'
import FEATURES_DATA from './configs/Features'

function FeaturesCard() {
  return (
    <>
      <h3 className='text-4xl text-gray-500 font-bold text-center'>Why To Choose Us?</h3>
      <div className='w-full bg-gray-50 py-12'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {FEATURES_DATA.map((FeatureObj) => {
              const { title, description, image, key } = FeatureObj;
              return (
                <div 
                  key={key} 
                  className='h-full bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center'
                >
                  <div className='h-[90px] w-[90px] flex items-center justify-center mb-4 bg-blue-50 rounded-full'>
                    <img 
                      src={image} 
                      alt={title} 
                      className='h-[70px] w-[70px] object-contain'
                      onError={(e) => e.target.src = 'https://via.placeholder.com/70?text=Icon'}
                    />
                  </div>
                  <h3 className='font-bold text-lg text-gray-800 mb-3'>{title}</h3>
                  <p className='text-sm text-gray-600 leading-relaxed flex-grow'>{description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default FeaturesCard