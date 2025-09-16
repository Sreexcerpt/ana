import React, { useState, useEffect } from 'react';
import './Topscrollbutton.css';

const TopScrollButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Add scroll event listener to show/hide the button
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerScroll = 200; // Adjust this value based on when you want the button to appear

      setIsVisible(scrollY > triggerScroll);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      className={`top-scroll-button ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
    >
      Top
    </button>
  );
};

export default TopScrollButton;
