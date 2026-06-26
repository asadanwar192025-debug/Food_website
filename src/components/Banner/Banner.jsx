import React from "react";
import BannerImg from "../../assets/banner.png";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* image section */}
          <div data-aos="zoom-in">
            <img
              src={BannerImg}
              alt=""
              className="max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover"
            />
          </div>

          {/* text details section */}
          <div className="flex flex-col justify-center gap-6 sm:pt-0">
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
              
Lorem ipsum dolor
            </h1>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 tracking-wide leading-5"
            >
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque
              reiciendis inventore iste ratione ex alias quis magni at optio
            </p>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 tracking-wide leading-5"
            >
             Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae ab sed, exercitationem minima aliquid eligendi distinctio? Fugit repudiandae numquam hic quo recusandae. Excepturi totam ad nam velit quasi quidem aspernatur.


            </p>
            <div className="flex  gap-4">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="text-4xl h-20 w-20 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-violet-400" />
              
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="text-4xl h-20 w-20 shadow-sm p-4 rounded-full bg-orange-100 dark:bg-orange-400" />
                
              </div>
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-4xl h-20 w-20 shadow-sm p-4 rounded-full bg-green-100 dark:bg-green-400" />
               
              </div>
             
            </div>
            <div
                    style={{
                      animation: "fadeInUp 1.2s ease-out",
                    }}
                  >
                    <button className="bg-gradient-to-r from-primary to-secondary text-white py-4 px-6 rounded-full w-fit mx-auto sm:mx-0 hover:scale-105 transition">
                      Order Now
                    </button>
                  </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;