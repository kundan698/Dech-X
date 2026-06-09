'use client'
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Responsive() {

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,   // desktop same
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    arrows: false,
    pauseOnHover: true,
    cssEase: "ease-in-out",

    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 } // same
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 } // tablet
      },
      {
        breakpoint: 640,   // 🔥 fix (480 → 640)
        settings: { slidesToShow: 1 } // mobile
      }
    ]
  };

  const ImageSlider = [
    { image: 'https://d2d5n4ft74bagm.cloudfront.net/media/banners/07b336dd-ed17-4b62-84c9-c18dc84265b3/1778234891.jpeg?w=90' },
    { image: 'https://d2d5n4ft74bagm.cloudfront.net/media/banners/d344a7dc-7977-4463-935c-de212f93ea97/1778582066.jpeg?w=90' },
    { image: 'https://d2d5n4ft74bagm.cloudfront.net/media/banners/264d7777-c372-44f9-af64-d53ffb1d2cfe/1778829273.jpeg?w=90' },
    { image: 'https://d2d5n4ft74bagm.cloudfront.net/media/banners/f60a0f10-ed69-47cb-b82d-6604c344666f/1778581884.jpeg?w=90' },
    { image: 'https://d2d5n4ft74bagm.cloudfront.net/media/banners/264d7777-c372-44f9-af64-d53ffb1d2cfe/1778829273.jpeg?w=90' }
  ];

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {ImageSlider.map((img, index) => (
          <div key={index} className="px-1">
            <img
              src={img.image}
              alt="banner"
              className="w-full h-full  " // 🔥 fix height only
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Responsive;

