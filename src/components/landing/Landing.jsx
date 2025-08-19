import React from "react";
import l1 from "../../assets/l1.jpg";
function Landing() {
  return (
    <div id="home" className="flex flex-wrap justify-center mt-[80px] gap-7">
      <div className="max-w-[600px] p-2">
        <h2 className="md:text-3xl text-xl font-serif font-bold">
          Explore Our Best Coffee in Our Shop
        </h2>
        <h3 className="mt-2 text-xl">
          We offer best drinks with suitable prices
        </h3>
        <p className="tracking-wider mt-3">
          We let you taste the best coffee with best prices and let you enjoy an
          amazing view of sunset which make you happier
        </p>
        <button className="hover:bg-yellow-600 mt-5 hover:text-white p-2 border rounded-sm">
          Check Now
        </button>
      </div>
      <div className="md:w-[400px] ">
        <img src={l1} alt="" className="md:w-[400px] w-[250px]" />
      </div>
    </div>
  );
}

export default Landing;
