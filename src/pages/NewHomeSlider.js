
import React, { useEffect, useState } from 'react';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { sliderData } from "../components/slider/slider-data";
import './NewHomeSlider.css';
import { FaPhoneAlt, FaVideo } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NewHomeSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideLength = sliderData.length;

  const autoScroll = true;
  let slideInterval;
  let intervalTime = 5000;

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slideLength - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slideLength - 1 : currentSlide - 1);
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, []);

  useEffect(() => {
    if (autoScroll) {
      const auto = () => {
        slideInterval = setInterval(nextSlide, intervalTime);
      };
      auto();
    }
    return () => clearInterval(slideInterval);
  }, [currentSlide, slideInterval, autoScroll]);

  return (
    <div>
      <div className="hero">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-sm-12 col-md-6 order-md-2 hero-image">
              <img src="./Slide.jpg" alt="Hero Image" width={'500px'} height={'300px'} />
            </div>
            <div className="col-sm-12 col-md-6 order-md-1 hero-text">
              <div className="slider" style={{ color: 'white' }}>
                <h2 style={{ textAlign: 'center', marginTop: '59px', color: '#343148' }}>Comprehensive & Unified Methodology </h2>
                {sliderData.map((slide, index) => {
                  const { heading, desc } = slide;
                  return (
                    <div
                      key={index}
                      className={index === currentSlide ? "slide current" : "slide"}
                    >
                      {index === currentSlide && (
                        <>
                          <div className="content">
                            <h2>{heading}</h2>
                            <p style={{ fontSize: '25px' }}>{desc}</p>
                            <hr />
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* Mobile call box */}
        <div className="hero-call-box">
          <a href="tel:+916366889406">
            <FaPhoneAlt /> +916366889406
          </a>
          <Link  to="/Videoconsultancy">
            <FaVideo /> Video Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NewHomeSlider;