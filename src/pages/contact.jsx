import React from "react";
import Card1 from "../images/card1.png";
import Card2 from "../images/card2.png";
import Card3 from "../images/card3.png";

export const Contact = () => {
  const cards = [
    { id: 1, image: Card1, title: "Card One" },
    { id: 2, image: Card2, title: "Card Two" },
    { id: 3, image: Card3, title: "Card Three" },
  ];

  return (
    <div id="contact" className="min-h-screen bg-gray-900 flex flex-col items-center p-6">
      
   
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12">
        Contact Us
      </h1>

   
      <div className="flex flex-col md:flex-row justify-center items-center justify-center gap-10 w-full max-w-6xl">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-gray-800 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 w-full md:w-1/3 flex flex-col items-center p-4 cursor-pointer"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-50 rounded-lg  mb-4"
            />
            
          </div>
        ))}
      </div>
    </div>
  );
};


