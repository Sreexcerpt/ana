import React, { useState, useEffect } from 'react';
import './NewSlider1.css'; // Import CSS for styling

const Slider = () => {
  // State to keep track of current slide index
  const [currentSlide, setCurrentSlide] = useState(0);

  // Data for slides (images and text)
  const slides = [
    {
      text: 'Experience the holistic:  healing power of Ayurveda',
      images: [
        './img/team-1.jpg'
      ],
    },
    {
      text: 'Experience true healing. Ayurveda & Naturopathy',
      images: [
        './images/ayu3.png'
      ],
    },
    {
      text: 'Biohack Your Health: Natural Solutions for a Radiant You',
      images: [
        './images/ayu12.png'
      ],
    },
  ];

  // Function to handle next slide
  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide === slides.length - 1 ? 0 : prevSlide + 1));
  };

  // Function to handle previous slide
  const prevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide === 0 ? slides.length - 1 : prevSlide - 1));
  };

  useEffect(() => {
    // Automatically slide to the next slide every 5 seconds
    const interval = setInterval(nextSlide, 5000);

    // Cleanup function to clear the interval when component unmounts
    return () => clearInterval(interval);
  }, [currentSlide]); // Re-run effect when the current slide changes

  return (
    <div className="slider-container">
      <div className="slider">
        <div className="left">
          {/* Display text of current slide */}
          <h2>{slides[currentSlide].text}</h2>
        </div>
        <div className="right">
          {/* Set background images for the right side */}
          {slides[currentSlide].images.map((image, index) => (
            <div key={index} className="bg-image" style={{ backgroundImage: `url(${image})` }} />
          ))}
        </div>
      </div>
      {/* Buttons for navigating to next and previous slides */}
      <button className="prev" onClick={prevSlide}>
        Prev
      </button>
      <button className="next" onClick={nextSlide}>
        Next
      </button>
    </div>
  );
};

export default Slider;
