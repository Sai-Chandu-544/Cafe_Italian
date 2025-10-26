import React from 'react'
import { MdOutlineLocationOn } from 'react-icons/md';
import { FaRegClock } from 'react-icons/fa6';
import { IoCallOutline } from 'react-icons/io5';
import { AiOutlineMail } from 'react-icons/ai';
import Rectangle from '../images/Rectangle.png';
import logo from "../images/logo.png"
import Title from "../images/Title.png"
import View_Menu from "../images/View_Menu.png"
import Bell_Icon from "../images/Bell_Icon.png"
import BookButton from "../images/BookButton.png"





export const HomePage = () => {
    return (

        <div className="w-full h-screen bg-[#050505]">
            <nav className="w-full h-[5vh] px-4 grid grid-cols-2 grid-rows-2 gap-4 lg:flex lg:justify-around lg:h-[5vh] lg:px-8">

                <div className="flex items-center gap-2 px-4">
                    <p className="text-[#CCAD64] lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        <MdOutlineLocationOn />
                    </p>
                    <p className="text-white lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        2 Bury Old Road, Manchester, M8 9JN
                    </p>
                </div>

                <div className="flex items-center gap-2 px-2 lg:mr-20">
                    <p className="text-[#CCAD64] lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        <FaRegClock />
                    </p>
                    <p className="text-white lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        Mon-Sat 11am - 11:30pm, Sun 12pm - 11pm
                    </p>
                </div>

                <div className="flex items-center gap-2 px-5 lg:mr-10">
                    <p className="text-[#CCAD64] lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        <IoCallOutline />
                    </p>
                    <p className="text-white lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        0161 795 5502
                    </p>
                </div>

                <div className="flex items-center gap-2 px-1 lg:mr-10">
                    <p className="text-[#CCAD64] lg:text-[10px] md:text-[8px] sm:text-[5px]">
                        <AiOutlineMail />
                    </p>
                    <p className="text-white lg:text-[10px] md:text-[8px] sm:text-[5px] ">
                        reservations@istanbulrestaurantmanchester.co.uk
                    </p>
                </div>
            </nav>

            <div className="h-[calc(100vh_-_5vh)] relative">
                <img src={Rectangle} alt="image" className="w-full h-full object-cover" />



                <div className="absolute top-5 left-0 w-full flex justify-center items-center z-10 px-2 sm:px-3 md:px-4 lg:px-6">

                    <ul className="flex flex-row gap-4 sm:gap-2 md:gap-6 justify-evenly w-1/3 cursor-pointer">
                        <li>
                            <a href="#home" className="text-white text-sm sm:text-[8px] md:text-lg hover:text-[#CCAD64]">HOME</a>
                        </li>
                        <li>
                            <a href="#menu" className="text-white text-sm sm:text-[8px] md:text-lg hover:text-[#CCAD64]">MENU</a>
                        </li>
                        <li>
                            <a href="#about" className="text-white text-sm sm:text-[8px] md:text-lg hover:text-[#CCAD64]">ABOUT</a>
                        </li>
                        <li>
                            <a href="#contact" className="text-white text-sm sm:text-[8px] md:text-lg hover:text-[#CCAD64]">CONTACT</a>
                        </li>
                    </ul>


                    <div className="w-1/3 flex justify-center items-center">
                        <img src={logo} alt="logo" className="w-20 h-10 sm:w-15 sm:h-8 md:w-25 md:h-15 object-contain" />
                    </div>


                    <div className="w-1/3 flex justify-end items-center z-10 cursor-pointer">

                      <a href="#booking">
  <img src={BookButton} alt="BookButton" className="lg:h-10 md:h-8 sm:h-5 object-contain " />
</a>

                    </div>



                </div>

                <div className="absolute top-60 left-0 w-full flex justify-center items-center z-20">
                    <img src={Title} alt="Title" className=" lg:h-40 md:h-20 sm:h-15 object-contain" />
                </div>



            </div>


            <div className="absolute lg:bottom-40  sm:bottom-95  md:bottom-80 left-0 w-full flex justify-center items-center z-20 cursor-pointer">
               
<a href="#menu">
  <img src={View_Menu} alt="View_Menu" className="lg:h-10 md:h-8 sm:h-5 object-contain cursor-pointer" />
</a>


            </div>
            <div className="absolute lg:bottom-10   sm:bottom-8 sm:right-10  w-full flex justify-end  right-20 z-20 cursor-pointer">
                <img src={Bell_Icon} alt="Bell_Icon" className=" h-20 object-contain" />
            </div>









        </div>
    )
}

