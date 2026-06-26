import React from "react";
import PlayStore from '../../assets/playstore.png'
import Gif from '../../assets/Gif.png'
import AppStore from '../../assets/Appstore.png'





const Available = () => {
  return (
    <div
      data-aos="zoom-in"
      className="min-h-[350px]  flex justify-center items-center mb-20 bg-gray-100 dark:bg-gray-800 text-white"
     
    >
      <div className="container">
      <div className="grid grid-col-1 sm:grid-cols-2 items-center gap-4">
          <div className="space-y-6 max-w-xl mx-auto">
         <h1 className="text-2xl text-center sm:text-left sm:text-4xl font-semibold dark:text-gray-400 text-gray-700 ">Foodly is Available for Android and IOS</h1>
         <div className="flex flex-wrap justify-center sm:justify-start items-center">
            <a href="#"><img src={PlayStore} alt="playstore" className="max-w-[150px] sm:max-w-[120px] md:max-w-[200px]"/></a>
            <a href="#"><img src={AppStore} alt="playstore" className="max-w-[150px] sm:max-w-[120px] md:max-w-[200px]"/></a></div>
        </div>
        <div data-aos="zoom-in" data-aos-duration="300" className="aos-init aos-animate">
            <img src={Gif} alt="gif" className="max-w-[300px] mx-auto"/></div>
      </div>
      </div>
    </div>
  );
};

export default Available;