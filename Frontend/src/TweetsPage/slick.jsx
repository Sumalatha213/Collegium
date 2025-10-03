// SliderComponent.js
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slick.css";  // Custom CSS for additional styling

const SliderComponent = () => {
  const settings = {
    dots: true,           // Enables dot indicators
    infinite: true,       // Enables infinite scrolling
    speed: 500,           // Slide transition speed (in milliseconds)
    slidesToShow: 1,      // Number of slides to show at a time
    slidesToScroll: 1,    // Number of slides to scroll at a time
    autoplay: true,       // Enables auto-playing
    autoplaySpeed: 3000,  // Time interval for auto-playing (in milliseconds)
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div className="slide">
          <h3>Slide 1</h3>
        </div>
        <div className="slide">
          <h3>Slide 2</h3>
        </div>
        <div className="slide">
          <h3>Slide 3</h3>
        </div>
        <div className="slide">
          <h3>Slide 4</h3>
        </div>
      </Slider>
    </div>
  );
};

export default SliderComponent;
