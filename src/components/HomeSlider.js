
//import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

import Slider from "react-animated-slider";
import "react-animated-slider/build/horizontal.css";
import "normalize.css/normalize.css";
import "../css/Slider-animation.css";
import "../index.css";
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// Add this import at the top of your HomeSlider component
import './SliderZoom.css';



const HomeSlider = () => {
  const [sliderInitialized, setSliderInitialized] = useState(false);

  useEffect(() => {
    const initializeSlider = () => {
      setSliderInitialized(true);
    };

    // Add any additional initialization logic here if needed

    // Initialize the slider after a delay
    const delay = 1000; // Adjust the delay time as needed
    setTimeout(initializeSlider, delay);

    return () => {
      // Cleanup logic if needed
    };
  }, []);

  const content = [

    {
      title: "Yoga",
      description:
        "Experience Oneness",
      image: "img/3.1.jpeg",


    },
    {
      title: "Diet and Nutrition",
      description:
        "Let Your Food Heal You",
      image: "../img1/diett11.jpg",

    },
    {
      title: "Counseling",
      description: " Remove | Restart | Uninstall & Install | Reboot",
      image: "../img/slider 11.jpg",
    },

    {
      title: "Acupuncture",
      description:
        "The Energy Heals YOU",
      image: "../img1/acupunctre 2.jpg",

    },
    {
      title: "Naturopathy",
      description:
        "Nature Cures",
      image: "../img/n3.jpeg",
    },
    {
      title: "Wellness to Corporate",
      description: " Integrated Clinic | Yoga | Workshop | Seminars | Talks",




      image: "../img/New folder/corp 7.jpeg",
    }

    // Your content array
  ];

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: sliderInitialized, // Start autoplay only after initialization
    cssEase: 'ease-in-out',
    pauseOnHover: true,
    duration: 6000,
  };


  return (
    <div>
      <div className="wrapper"></div>

      <Slider className="slider-wrapper" {...settings}>
        {content.map((item, index) => {
          if (!item || !item.image) {
            // Skip rendering if item or image is undefined
            return null;
          }

          // Define the path for each slider
          let path;
          switch (index) {
            case 0:
              path = '/yoga';
              break;
            case 1:
              path = '/diet';
              break;
            case 2:
              path = '/counselleing';
              break;
            case 3:
              path = '/acupenture';
              break;
            case 4:
              path = '/stressdeletion';
              break;
            case 5:
              path = '/seminars';
              break;
            default:
              path = '/';
          }

          return (
            <Link to={path} key={index}>
              <div
                className="slider-content zoom-effect"
                style={{
                  background: `url('${item.image}') no-repeat center center`,
                  backgroundSize: 'cover', // Ensure the image covers the entire container
                  height: "500px"
                }}
              >
                <div className="inner">
                  <h1 style={{ color: "whitesmoke" }}>{item.title}</h1><br />
                  <h3 style={{ color: 'white', whiteSpace: 'pre-line' }}>
                    {item.description.split(' | ').map((point, pointIndex) => (
                      <React.Fragment key={pointIndex}>
                        {point}
                        &nbsp;&nbsp;&bull;&nbsp;&nbsp; {/* Display a bullet point */}
                      </React.Fragment>
                    ))}
                  </h3>
                </div>
              </div>
            </Link>
          );
        })}
      </Slider>
    </div>
  );
};

export default HomeSlider;

















