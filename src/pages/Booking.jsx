import BookingImage from "../images/BookingImage.png"
import BookingContentImage from "../images/BookingContentImage.png"

export const Booking = () => {
  return (
    <>
    <div id="booking" className="min-h-screen bg-[#050505] flex items-center justify-center w-full p-6">
  <div className="relative w-full max-w-5xl">
    {/* Left Image */}
    <img
      src={BookingImage}
      alt="Booking"
      className="w-full h-full rounded-lg shadow-lg object-cover"
    />

 
    <div className="absolute top-0 left-0 ">
      <img src={BookingContentImage} alt="BookingContentImage" className=" lg:h-80 sm:h-60"/>
    </div>
  </div>
</div>

    </>
    
  )
}
