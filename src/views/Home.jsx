import React from "react";
import { BiFontFamily } from "react-icons/bi";
import img1 from "./../assets/ImgH/img1.png";
import img2 from "./../assets/ImgH/img2.png";
import img3 from "./../assets/ImgH/img3.png";
import img4 from "./../assets/ImgH/img4.png";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div
      style={{ fontFamily: "Roboto Mono" }}
      className="w-full h-screen bg-[#91FFB2]"
    >
      {/* ส่วนบน */}
      <div className="w-8/12 mx-auto flex py-20 ml-20 ">
        {/* ส่วนที่1*/}
        <div className="flex-1 flex flex-col justify-start items-start">
          <h1 className="text-3xl font-bold text-[#333333]">
            My Web Design by
          </h1>
          <h1 className="text-3xl font-bold text-[#333333]">
            React + TailwindCSS
          </h1>
          <div className="mt-10">
            <span className="text-[#333333] text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque architecto soluta, qui in illo, quaerat sequi magni
              neque quo deserunt ut placeat et tempore minima possimus minus
              maiores quam accusantium.
            </span>
            <div>
              <a
                href="#"
                className="bg-[#333333] text-white text-xl rounded-4xl py-4 px-8 hover:bg-[#282828] "
              >
                Follow Me
              </a>
            </div>
          </div>
          <div className="mt-25 flex gap-5">

            <Link to ="/MypageA">
              <img src={img1} className="w-82 h-min mr-5" />
            </Link>

            <Link>
              <img src={img3} className="w-82 h-min" />
            </Link>

          </div>
        </div>
        {/* ส่วน2 และ ส่วน3 */}
        <div className="flex flex-row justify-end items-center gap-10 ml-auto mr-20">
          <Link>
            <img src={img4} className="w-56 h-min" />
          </Link>

          <Link>
            <img src={img2} className="w-34 h-min" />
          </Link>
        </div>
      </div>
      {/* ส่วนล่าง */}
    </div>
  );
}
