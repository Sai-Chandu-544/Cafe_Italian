import React from 'react'
import ReviewsImage from "../images/ReviewsImage.png"

export const Reviews = () => {
  return (
     <>
        <div className="min-h-screen bg-[#050505] flex items-center justify-center w-full p-6">
      <div className="relative w-full max-w-5xl">
        {/* Left Image */}
        <img
          src={ReviewsImage}
          alt="Booking"
          className="w-full h-full rounded-lg shadow-lg object-cover"
        />
    
     
       
      </div>
    </div>
    
        </>
  )
}

