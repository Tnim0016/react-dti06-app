import React from "react";
import Hello from "./../assets/ImgA/Hello.png";
import img1 from "./../assets/ImgA/img1.png";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { BiFontFamily } from "react-icons/bi";

export default function MypageA() {
  return (
    <>
      <div style={{ fontFamily: "Monomaniac One, sans-serif" }}
        
        className="w-full h-lvh flex flex-col items-center bg-black"
      >
        {/* ส่วนบน */}
        <div className="w-10/12 mx-auto grid grid-cols-3 mt-15 items-center justify-center">
          <div className="flex-1 flex gap-10 text-2xl mr-20">
            <a href="#" className="text-white">
              Portfolio
            </a>
            <a href="#" className="text-white">
              About{" "}
            </a>
            <a href="#" className="text-white">
              Get In Touch
            </a>
          </div>
          <div className="flex-1 flex justify-center items-center ">
            <img src={Hello} alt="Hello" className="w-20" />
          </div>

          <div className="flex-1 text-white flex gap-5 justify-end  text-2xl">
            <FaGithub />
            <FaInstagram />
            <FaTwitterSquare />
            <FaLinkedin />
          </div>
        </div>
        {/*ส่วนกลาง*/}
        <div className="w-10/12 mt-25 flex flex-col justify-center items-center text-center">

            <span className="text-[#fffdfd]  text-4xl">
             Somrak Sudyodjing
             </span><br/>

             <span className="text-[#01d5a2]  text-4xl">
             Freelance Web Developer
             </span><br/>

             <span className="text-[#fffdfd]  text-4xl">
             Based In THAILAND
             </span>
             
            </div>

        {/*ส่วนล่าง*/}
        <div className="flex-1 justify-self-end mt-15">
          <img src={img1} alt="img1" className="w-70 h-70 object-cover rounded-full p-3 border-4 border-[#01d5a2]" />
          </div>

      </div>
    </>
  );
}
