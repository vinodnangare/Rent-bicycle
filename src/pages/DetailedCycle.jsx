import React from "react";
import { useLocation, useNavigate } from "react-router";

function DetailedCycle() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <div className="text-center mt-10">No cycle selected.</div>;

  const handleBook = () => {
    navigate("/Book", { state: state });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-3xl mx-auto p-6 mt-6">
   
        <div className="w-full h-96 bg-gray-200 rounded-xl shadow-lg overflow-hidden mb-8 flex items-center justify-center">
          <img
            src={state.img}
            alt={state.name}
            className="w-full h-full object-contain"
            onError={(e) => e.target.src = 'https://via.placeholder.com/400x300?text=Cycle+Image'}
          />
        </div>

        <div className="bg-white shadow-lg rounded-xl p-8">
          
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{state.name}</h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-6">{state.desc}</p>

          <div className="bg-blue-100 p-6 rounded-lg mb-8">
            <p className="text-gray-700 text-sm font-semibold mb-1">RENTAL PRICE</p>
            <p className="text-4xl font-bold text-blue-600">
              ₹{state.rate} <span className="text-lg text-gray-600">/hour</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-semibold">CONDITION</p>
              <p className="text-lg font-bold text-gray-800">Excellent</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm font-semibold">AVAILABILITY</p>
              <p className="text-lg font-bold text-green-600">Available Now</p>
            </div>
          </div>

          <button
            onClick={handleBook}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-xl transition transform hover:scale-105 shadow-lg"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailedCycle;
