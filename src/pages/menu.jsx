import menu1 from "../images/menu1.png";
import menu2 from "../images/menu2.png";
import menu3 from "../images/menu3.png";
import View_Menu from "../images/View_Menu.png"

export const Menu = () => {
  return (
    <div  id="menu" className="min-h-screen w-full flex flex-col gap-5 bg-[#050505] pt-32 pb-20 cursor-pointer">
 
      <div className="flex justify-center items-center h-[20vh] ">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center tracking-wide">
          OUR MENU
        </h1>
      </div>

      <div className="flex justify-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl w-full px-6 justify-items-center">
          
          <div className="w-full max-w-xs bg-[#1a1a1a] p-4 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 text-center">
            <img
              src={menu1}
              alt="Pizza"
              className="w-full h-64 md:h-72 rounded-lg object-fit"
            />
           
            
          </div>

         
          <div className="w-full max-w-xs bg-[#1a1a1a] p-4 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 text-center">
            <img
              src={menu2}
              alt="Burger"
              className="w-full h-64 md:h-72 rounded-lg object-fit"
            />
            
         
          </div>

         
          <div className="w-full max-w-xs bg-[#1a1a1a] p-4 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 text-center">
            <img
              src={menu3}
              alt="Pasta"
              className="w-full h-64 md:h-72 rounded-lg object-fit"
            />
            
           
          </div>
        </div>
      </div>

     
      <div className="flex justify-center  items-center ">
      <a href="#ourSpecials">
  <img src={View_Menu} alt="View_Menu" className="h-10 cursor-pointer" />
</a>

      </div>
    </div>
  );
};
