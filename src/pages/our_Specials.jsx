import React, { useState } from "react";
import menu1 from "../images/special1.png";
import menu2 from "../images/special2.png";
import menu3 from "../images/special3.png";
import OurSpecials from "../images/OurSpecials.png"

const images = [
  { src: menu1, label: "Pizza" },
  { src: menu2, label: "Burger" },
  { src: menu3, label: "Pasta" }
];

export const Specials = () => {
  const [index, setIndex] = useState(0);


  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div  id="ourSpecials" className="min-h-screen flex flex-col items-center bg-[#050505] py-10 ">
     
      <div className="flex justify-center items-center  mb-10 mt-6 h-[20vh]">
       <img src={OurSpecials} alt="OurSpecials " className="lg:h-10 sm:h-5" />
      </div>

 
      <div className="flex flex-col items-center w-full max-w-xs md:max-w-md">
        
        <div className="relative flex flex-col items-center p-4 bg-[#1a1a1a] rounded-tl-lg rounded-tr-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-pointer w-full">
          <img
            src={images[index].src}
            alt={images[index].label}
            className="w-full h-60 md:h-80 rounded-lg object-cover"
          />
          <div className="mt-4 text-white text-xl font-bold uppercase">
            {images[index].label}
          </div>
         
  
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#121212] bg-opacity-60 hover:bg-[#CCAD64] text-white rounded-full p-2"
          >
            &#8592;
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#121212] bg-opacity-60 hover:bg-[#CCAD64] text-white rounded-full p-2"
          >
            &#8594;
          </button>
        </div>

        <div className="flex justify-center mt-6 gap-2">
          {images.map((img, i) => (
            <span
              key={img.label}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                i === index ? "bg-[#CCAD64] scale-150" : "bg-white bg-opacity-20"
              }`}
            ></span>
          ))}
        </div>
      </div>

   
     
    </div>
  );
};
