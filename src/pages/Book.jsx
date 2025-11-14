import React, { useState } from 'react';
import { useLocation } from 'react-router';

function Book() {
  const { state } = useLocation();
  const cycle = state || {};

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    date: '',
    startTime: '',
    hours: 1,
    coupon: ''
  });

  const pricePerHour = cycle.rate || 50;
  const totalPrice = formData.hours * pricePerHour;
  const discountedPrice = formData.coupon ? totalPrice * 0.9 : totalPrice;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'hours' ? parseInt(value) || 1 : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.email || !formData.date || !formData.startTime) {
      alert('Please fill all required fields');
      return;
    }
    console.log('Booking Details:', {
      cycleName: cycle.name,
      ...formData,
      totalPrice: discountedPrice
    });
    alert(`Booking confirmed! Total: ₹${discountedPrice}`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gradient-to-b from-blue-50 to-white rounded-xl shadow-lg mt-6 mb-10">
      <div className="flex gap-6 mb-8 pb-6 border-b-2 border-blue-200">
        <div className="w-40 h-40 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
          {cycle.img ? (
            <img src={cycle.img} alt={cycle.name} className="w-full h-full object-cover rounded-lg" />
          ) : (
            <span className="text-gray-600 text-center">Cycle Image</span>
          )}
        </div>
        
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{cycle.name || "Cycle"}</h2>
          <p className="text-gray-600 mb-3">{cycle.desc || "Quality bicycle for rent"}</p>
          <p className="text-2xl font-bold text-blue-600">₹{pricePerHour} <span className="text-sm text-gray-600">/hour</span></p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Booking Details</h3>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleInputChange}
            placeholder="Enter 10-digit mobile number"
            pattern="[0-9]{10}"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Date Required *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Start Time *</label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Hours Required *</label>
            <select
              name="hours"
              value={formData.hours}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
              required
            >
              {[1, 2, 3, 4, 5, 6, 8, 12, 24].map(h => (
                <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Coupon Code (Optional)</label>
          <input
            type="text"
            name="coupon"
            value={formData.coupon}
            onChange={handleInputChange}
            placeholder="Enter coupon code for discount"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />
          {formData.coupon && <p className="text-sm text-green-600 mt-1">✓ Coupon applied (10% discount)</p>}
        </div>

        <div className="bg-blue-100 p-5 rounded-lg mt-6">
          <div className="flex justify-between mb-2">
            <span className="text-gray-700">Base Price:</span>
            <span className="font-semibold">₹{totalPrice}</span>
          </div>
          {formData.coupon && (
            <div className="flex justify-between mb-2 text-green-600">
              <span>Discount (10%):</span>
              <span>-₹{(totalPrice * 0.1).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xl font-bold text-blue-600 border-t-2 border-blue-300 pt-2">
            <span>Total Amount:</span>
            <span>₹{discountedPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-lg transition transform hover:scale-105 mt-6"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Book;
