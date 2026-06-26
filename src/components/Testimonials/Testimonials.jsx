import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaQuoteRight } from "react-icons/fa6";

import "swiper/css";

const testimonialData = [
  {
    id: 1,
    name: "Victor",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 4,
    name: "Elon Musk",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 5,
    name: "Bill Gates",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/105/105",
  },
  {
    id: 6,
    name: "Mark Zuckerberg",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
    img: "https://picsum.photos/106/106",
  },
];

const Testimonial = () => {
  return (
    <div className="py-10 mb-10">
      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            What our customer say
          </p>

          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>

          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>

        {/* Testimonial Slider */}
        <div data-aos="zoom-in">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={20}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
          >
            {testimonialData.map((data) => (
              <SwiperSlide key={data.id}>
                <div className="flex justify-center my-6">
                  <div
                    className="
                    flex flex-col items-center gap-4
                    shadow-lg py-8 px-6 rounded-xl
                    dark:bg-gray-800 bg-primary/10
                    relative
                    max-w-[600px] w-full
                  "
                  >
                    {/* Image */}
                    <div>
                      <img
                        src={data.img}
                        alt={data.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="text-center space-y-3">
                      <p className="text-sm text-gray-500">{data.text}</p>

                      <h2 className="text-xl font-bold text-black/80 dark:text-white">
                        {data.name}
                      </h2>
                    </div>

                    {/* Quote Icon */}
                    <FaQuoteRight className="absolute top-6 right-6 text-5xl text-primary/20 rotate-12" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;