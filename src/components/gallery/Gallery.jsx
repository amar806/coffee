import React from "react";
import ImageData from "./GalleryData";

function Gallery() {
  return (
    <div id="gallery">
      <h2 className="text-center mt-[50px] md:text-3xl text-xl font-bold font-serif">
        {" "}
        <span className="text-yellow-600">Our</span> Gallery
      </h2>
      <div className="carousel carousel-center flex justify-center align-middle bg-neutral rounded-box mt-9 space-x-4 p-4">
        {ImageData.map((element) => (
          <div className="carousel-item w-[300px]">
            <img src={element.img} className="rounded-box" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
