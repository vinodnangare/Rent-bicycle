import React from "react";
import { useNavigate } from "react-router";
import HeroRanger from '../images/HeroRanger.png';
import Navbar from "../Navbar";
function AllCycles() {
  const navigate = useNavigate();

  const cycles = [
    {
      id: 1,
      name: "Hero Ranger",
      img: "https://rukminim2.flixcart.com/image/480/480/ja48osw0-1/cycle/y/p/c/rangerdtb-vx-26t-6-speed-mountain-cycle-hero012-19-5-hero-original-imaezrbugr3pmg5d.jpeg?q=90",
      desc: "A strong mountain bicycle suitable for off-road and city rides.",
      rate: 50,
    },
    {
      id: 2,
      name: "Atlas Ultra",
      img: "https://evelo.com/cdn/shop/files/EVELO_Atlas_360_00008.png?crop=center&height=1366&v=1738166203&width=2048",
      desc: "Lightweight bicycle ideal for long smooth rides.",
      rate: 40,
    },
    {
      id: 3,
      name: "Mach City iBike",
      img: "https://m.media-amazon.com/images/I/716FOpy6e-L.jpg",
      desc: "Comfort bicycle with smooth gear shift and premium feel.",
      rate: 60,
    },
    {
      id: 4,
      name: "Trek Mountain Pro",
      img: "https://res.cloudinary.com/trekbikes/image/upload/b_rgb:FFFFFF,c_pad,dpr_2.0,f_auto,h_450,q_auto,w_600/c_pad,h_450,w_600/Procaliber97_22_35114_B_Portrait?pgw=1",
      desc: "Professional mountain bike with advanced suspension system.",
      rate: 75,
    },
    {
      id: 5,
      name: "Giant Escape 3",
      img: "https://5.imimg.com/data5/SELLER/Default/2022/6/UX/ZG/GK/3923239/giant-escape-3-2022-bicycle.jpg",
      desc: "Hybrid bicycle perfect for commuting and casual rides.",
      rate: 45,
    },
    {
      id: 6,
      name: "Specialized Rockhopper",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNeCf5kfYEylnmr0n09uw7LSEpxreH6uDxVg&s",
      desc: "Rugged mountain bike designed for challenging terrain.",
      rate: 70,
    },
    {
      id: 7,
      name: "Merida Crossway",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrPRc-67LWDusJm6LLkmFnl9cwWZY7gr3R8g&s",
      desc: "Smooth and efficient road bicycle for speed lovers.",
      rate: 55,
    },
    {
      id: 8,
      name: "Scott Aspect",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_EFxoNVF8-AxtgC2t3KDncdHKciIeyhvlgA&s",
      desc: "Entry-level mountain bike with great value for money.",
      rate: 48,
    },
    {
      id: 9,
      name: "Cannondale Synapse",
      img: "https://cdn.mos.cms.futurecdn.net/aqFUfepYe4CHgbz5YErunA-600-80.jpg",
      desc: "Comfortable endurance road bike for long distance rides.",
      rate: 65,
    },
  ];

  const openDetails = (cycle) => {
    navigate("/details", { state: cycle });
  };

  return (
    <>
<Navbar />
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Available Cycles</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {cycles.map((cycle) => (
          <div
            key={cycle.id}
            className="border rounded-xl shadow-md p-3 cursor-pointer bg-white hover:shadow-lg"
            onClick={() => openDetails(cycle)}
          >
            <img
              src={cycle.img}
              alt={cycle.name}
              className="w-full h-40 object-cover rounded-md"
            />

            <h3 className="text-xl font-bold mt-3">{cycle.name}</h3>
            <p className="text-gray-600 mt-1 text-sm">
              {cycle.desc.slice(0, 50)}...
            </p>

            <p className="text-lg font-semibold text-blue-600 mt-2">
              ₹{cycle.rate} / hour
            </p>
          </div>
        ))}

      </div>
    </div>
    </>
  );
}

export default AllCycles;
