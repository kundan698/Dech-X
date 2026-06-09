import React from "react";
import Slider from "react-slick";

export default function BannerSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed: 3000,
    
    
  };
  return (
    <Slider {...settings}>
      <div>
       <div>
         <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/shoip_your_size.jpg?v=1767777997" alt="" />
       </div>
      </div>
      <div>
       <div>
         <img src="https://cdn.shopify.com/s/files/1/0420/7073/7058/files/jpeg-optimizer_sc_widget_banner_updated.jpg?v=1759748443" alt=""  className=""/>
       </div>
      </div>
      
      
    </Slider>
  );
}