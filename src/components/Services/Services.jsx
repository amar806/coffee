import React from "react";
import ServicesData from "./ServicesData";

function Services() {
  return (
    <div id="services">
      <h2 className="text-center mt-[50px] md:text-3xl text-xl font-bold font-serif">
        {" "}
        <span className="text-yellow-600">Our</span> Services
      </h2>
      <div className="flex justify-center flex-wrap gap-5 mt-[30px]">
        {ServicesData.map((element) => (
          <div className="card bg-base-100 w-96 shadow-sm">
            <div className="card-body">
              <h2 className="card-title">{element.title}</h2>
              <p>{element.description}</p>
            </div>
            <figure>
              <img src={element.photo} alt="Shoes" />
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
