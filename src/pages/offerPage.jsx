import Title2 from "../images/Title2.png"
import menu4 from "../images/menu4.png"
import menu5 from "../images/menu5.png"
import menu6 from "../images/menu6.png"




export const Offer = () => {
  return (
    <div id="about" className="min-h-screen  w-full flex items-center justify-center bg-[#050505] py-10">
      <div className="flex flex-col items-center  w-full px-4 gap-5">
        <img
          src={Title2}
          alt="Image 1"
          className="w-full md:w-1/2 lg:w-1/3 rounded-lg shadow-lg"
        />
        <img
       src={menu4}
          alt="Image 2"
          className="w-full md:w-1/3 lg:w-1/2 rounded-lg shadow-lg"
        />
        <img
      
            src={menu5}
          className="w-full md:w-1/3 lg:w-1/2 rounded-lg shadow-lg"
        />
        <img
             src={menu6}
          alt="Image 4"
          className="w-full md:w-1/3 lg:w-1/2 rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};


