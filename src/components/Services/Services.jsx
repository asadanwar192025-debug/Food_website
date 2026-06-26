import React from "react";
import Img1 from "../../assets/services/biryani.png"
import { FaStar } from "react-icons/fa6";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Biryani",
    description:"Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
  
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img1,
    title: "Karahi",
    description:"Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img1,
    title: "Cold Coffee",
    description:"Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit",
    aosDelay: "400",
  },
 
];

const Products = () => {
  return (
    <div className="pt-14 ">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Our Services
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Services
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
         Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur eveniet necessitatibus impedit quia labore, recusandae ab. Veritatis molestias at nisi temporibus aspernatur, sed dolorem vero eveniet aliquid, voluptate
          </p>
        </div>
        {/* Body section */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3   md:gap-5  mt-44 place-items-center">
            {/* card section */}
            {ProductsData.map((data) => (
              <div
                data-aos="fade-up"
                data-aos-delay={data.aosDelay}
                key={data.id}
                className=" rounded-2xl space-y-3 bg-white dark:bg-gray-800 hover:bg-primary/90
                dark:hover:bg-primary hover:text-white relative shadow-xl duration-200 group max-w-[300px] "
              >
              <div className="h-[100px]">
                  <img
                  src={data.img}
                  alt=""
                  className="h-[200px] w-[200px]  object-cover block mx-auto group-hover:scale-105 transform -translate-y-20 duration-300 drop-shadow-md "
                /> 
              </div>
                <div className="text-center pt-4 pb-4">
                  <h3 className="font-bold text-2xl">{data.title}</h3>
                 <p className="text-sm text-gray-500 group-hover:text-white ">{data.description}</p>
                
                 
                </div>
              </div>
            ))}
          </div>
        
        </div>
      </div>
    </div>
  );
};

export default Products;