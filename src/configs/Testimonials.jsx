import React from 'react'

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Rajesh Kumar",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      comment: "Excellent service! The bikes are well-maintained and the rental process is very smooth. Highly recommended!",
      location: "Mumbai"
    },
    {
      id: 2,
      name: "Priya Sharma",
      image: "https://i.pravatar.cc/150?img=2",
      rating: 4.5,
      comment: "Great experience renting a bicycle. The staff was helpful and the pricing is very reasonable.",
      location: "Delhi"
    },
    {
      id: 3,
      name: "Amit Patel",
      image: "https://i.pravatar.cc/150?img=3",
      rating: 5,
      comment: "Best cycle rental service in the city. Fast delivery, quality bikes, and excellent customer support!",
      location: "Bangalore"
    },
    {
      id: 4,
      name: "Sneha Gupta",
      image: "https://i.pravatar.cc/150?img=4",
      rating: 4,
      comment: "Very convenient and affordable. Perfect for weekend cycling trips. Will definitely use again!",
      location: "Pune"
    },
    {
      id: 5,
      name: "Vikram Singh",
      image: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      comment: "Outstanding service! The bikes are in perfect condition and the rental rates are competitive.",
      location: "Chennai"
    },
    {
      id: 6,
      name: "Anjali Verma",
      image: "https://i.pravatar.cc/150?img=6",
      rating: 4.5,
      comment: "Really impressed with the variety of cycles available. Great quality and excellent service!",
      location: "Hyderabad"
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className='flex items-center gap-1'>
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-xl ${
              i < Math.floor(rating)
                ? 'text-yellow-400'
                : i < rating
                ? 'text-yellow-300'
                : 'text-gray-300'
            }`}
          >
            ★
          </span>
        ))}
        <span className='ml-2 text-sm font-semibold text-gray-700'>{rating}</span>
      </div>
    );
  };

  return (
    <div className='w-full bg-gradient-to-b from-white to-blue-50 py-16'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Header */}
        <div className='text-center mb-12'>
          <h2 className='text-4xl md:text-5xl font-bold text-gray-800 mb-4'>
            What Our Customers Say
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Join thousands of satisfied customers who have enjoyed our bicycle rental service
          </p>
        </div>

        {/* Overall Rating Summary */}
        <div className='bg-white rounded-lg shadow-md p-8 mb-12 text-center'>
          <div className='flex flex-col md:flex-row items-center justify-center gap-8'>
            <div>
              <div className='text-5xl font-bold text-blue-600 mb-2'>4.8</div>
              <div className='flex justify-center mb-2'>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className='text-3xl text-yellow-400'>★</span>
                ))}
              </div>
              <p className='text-gray-600 font-semibold'>Based on 120+ reviews</p>
            </div>
            <div className='border-l-2 border-gray-300 pl-8'>
              <p className='text-gray-700 text-lg font-semibold'>
                Average customer satisfaction rating across all services
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {reviews.map((review) => (
            <div
              key={review.id}
              className='bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col'
            >
              {/* Star Rating */}
              <div className='mb-4'>
                {renderStars(review.rating)}
              </div>

              {/* Review Text */}
              <p className='text-gray-700 text-sm leading-relaxed mb-6 flex-grow'>
                "{review.comment}"
              </p>

              {/* User Info */}
              <div className='flex items-center gap-4 pt-4 border-t border-gray-200'>
                <img
                  src={review.image}
                  alt={review.name}
                  className='w-12 h-12 rounded-full object-cover'
                />
                <div>
                  <p className='font-bold text-gray-800'>{review.name}</p>
                  <p className='text-sm text-gray-500'>{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </div>
  );
}

export default Testimonials;