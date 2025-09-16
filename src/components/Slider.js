import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const MainSlider = () => {
  const slideStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', // Center horizontally
    justifyContent: 'center', // Center vertically
    height: '100%', // Ensure the slide takes the full height
  };

  const textStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Add a semi-transparent background
    padding: '10px',
    borderRadius: '5px',
    textAlign: 'center',
  };

  return (
    <div>
      <Carousel autoPlay infiniteLoop interval={1000}>
        <div style={slideStyle}>
          <img src="/path-to-image1.jpg" alt="Image 1" />
          <div style={textStyle}>
            Text for Image 1
          </div>
        </div>
        <div style={slideStyle}>
          <img src="/path-to-image2.jpg" alt="Image 2" />
          <div style={textStyle}>
            Text for Image 2
          </div>
        </div>
        <div style={slideStyle}>
          <img src="/path-to-image3.jpg" alt="Image 3" />
          <div style={textStyle}>
            Text for Image 3
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default MainSlider;
