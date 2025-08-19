import React from "react";
import b1 from "../../assets/about/b4.jpg";
function About() {
  return (
    <div id="about">
      <h2 className="text-center mt-[50px] md:text-3xl text-xl font-bold font-serif">
        {" "}
        <span className="text-yellow-600">About</span> Us
      </h2>

      <div className="flex justify-center align-middle gap-[40px] flex-wrap mt-[40px]">
        <div className="md:max-w-[400px] w-[250px]">
          <img src={b1} alt="" />
        </div>
        <div className="bg-[#e3d9cc] shadow-lg  max-h-[300px] w-fit p-3">
          <h2 className="text-2xl font-semibold mb-3">Learn More About Us</h2>
          <p className="max-w-[350px] font-light">
            At Our coffe shop, we believe every cup tells a story. We serve
            freshly brewed coffee made from carefully delected beans,prepared
            with passion and love
          </p>
          <button className="bg-[#ab9a84] p-2 mt-4 border text-black">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;
