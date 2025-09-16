// import React, { useState, useEffect } from 'react';
// import './HomeSliderTrail.css';

// const HomeSliderTrail = () => {
//   const [activeSlideIndex, setActiveSlideIndex] = useState(0);
//   const slidesLength = 6;

//   useEffect(() => {
//     const autoplayInterval = setInterval(() => {
//       changeSlide('up');
//     }, 3000);

//     return () => {
//       clearInterval(autoplayInterval);
//     };
//   }, []);

//   const changeSlide = (direction) => {
//     const sliderHeight = window.innerHeight;
//     if (direction === 'up') {
//       setActiveSlideIndex((prevIndex) => (prevIndex + 1) % slidesLength);
//     } else if (direction === 'down') {
//       setActiveSlideIndex((prevIndex) => (prevIndex - 1 + slidesLength) % slidesLength);
//     }
//   };

//   const slideStyles = {
//     rightSlide: {
//       transform: `translateY(-${activeSlideIndex * 65}vh)`,
//     },
//     leftSlide: {
//       transform: `translateY(${activeSlideIndex * 65}vh)`,
//       top: `-${(slidesLength - 1) * 65}vh`,
//     },
//   };

//   return (
//     <div className="slider-container1">
//       <div className="left-slide1" style={slideStyles.leftSlide}>
//       <div style={{ backgroundColor: '#F5DAD2' }}>  

//           <h1>Naturopathy</h1>
//           <p>Nature Cures You</p>
//         </div>
//         <div style={{ backgroundColor: '#F5DAD2' }}>
//           <h1>Wellness to Corporate</h1>
//           <p>Integrated Clinic | Yoga | Workshop | Seminars | Talks</p>
//         </div>
//         <div style={{ backgroundColor: '#F5DAD2' }}>
//           <h1>Counseling</h1>
//           <p>Remove | Restart | Uninstall & Install | Reboot</p>
//         </div>
//         <div style={{ backgroundColor: '#F5DAD2' }}>
//           <h1>Diet and Nutrition</h1>
//           <p>Let Your Food Heal You</p>
//         </div>
//         <div style={{ backgroundColor: '#F5DAD2' }}>
//           <h1>Acupuncture</h1>
//           <p>Let The Energy Heal YOU</p>
//         </div>
//         <div style={{ backgroundColor: '#F5DAD2' }}>
//           <h1>Yoga</h1>
//           <p>Experience Oneness</p>
//         </div>
        
//       </div>
//       <div className="right-slide1" style={slideStyles.rightSlide}>
//         <div style={{ backgroundImage: 'url("./img2/yoga.jpg")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//         <div style={{ backgroundImage: 'url("./img2/acupunctre\\ 2.jpg")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//         <div style={{ backgroundImage: 'url("./img2/diet4.png")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//         <div style={{ backgroundImage: 'url("./img2/councilling1.jpeg")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//         <div style={{ backgroundImage: 'url("./img2/wellnesscorp2.jpg")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//         <div style={{ backgroundImage: 'url("./img2/naturopathy.jpeg")', backgroundSize: 'cover' }} className="slider-content zoom-effect"></div>
//       </div>
//     </div>
//   );
// };

// export default HomeSliderTrail;


// import React, { useState, useEffect } from 'react';
// import './HomeSliderTrail.css';

// const HomeSliderTrail = () => {
//   const [activeSlideIndex, setActiveSlideIndex] = useState(0);
//   const slidesLength = 6;
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 767);
//     };

//     handleResize(); // Check the initial window size

//     window.addEventListener('resize', handleResize);

//     const autoplayInterval = setInterval(() => {
//       changeSlide('up');
//     }, 3000);

//     return () => {
//       clearInterval(autoplayInterval);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   const changeSlide = (direction) => {
//     const sliderHeight = window.innerHeight;
//     if (direction === 'up') {
//       setActiveSlideIndex((prevIndex) => (prevIndex + 1) % slidesLength);
//     } else if (direction === 'down') {
//       setActiveSlideIndex((prevIndex) => (prevIndex - 1 + slidesLength) % slidesLength);
//     }
//   };

//   const slideStyles = {
//     rightSlide: {
//       transform: `translateY(-${activeSlideIndex * 65}vh)`,
//     },
//     leftSlide: {
//       transform: `translateY(${activeSlideIndex * 65}vh)`,
//       top: `-${(slidesLength - 1) * 65}vh`,
//     },
//   };

//   return (
//     <div className="slider-container1">
//       <div className="left-slide1" style={slideStyles.leftSlide}>
//         {!isMobile && (
//           <>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Naturopathy</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Nature Cures You</p>
//             </div>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Wellness to Corporate</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Integrated Clinic | Yoga | Workshop | Seminars | Talks</p>
//             </div>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Counseling</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Remove | Restart | Uninstall &amp; Install | Reboot</p>
//             </div>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Diet and Nutrition</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Let Your Food Heal You</p>
//             </div>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Acupuncture</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Let The Energy Heal You</p>
//             </div>
//             <div style={{ backgroundColor: '#f4c2c2' }}>
//               <h1>Yoga</h1>
//               <p style={{fontWeight:"bold",fontSize:"20px",fontFamily:"Circular"}}>Experience Oneness</p>
//             </div>
//           </>
//         )}
//       </div>
//       <div className="right-slide1" style={slideStyles.rightSlide}>
//         <div
//           style={{
//             backgroundImage: 'url("./img2/yoga.jpg")',
//             backgroundSize: 'cover',
           
            
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Yoga<br/>Experience Oneness</h1></div>

// <div
//           style={{
//             backgroundImage: 'url("./img2/acupunctre\\ 2.jpg")',
//             backgroundSize: 'cover',
           
            
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Acupunctre<br/>Let The Energy Heal YOU</h1></div>

// <div
//           style={{
//             backgroundImage: 'url("./diet001.png")',
//             backgroundSize: '810px ',
//             backgroundColor: "#f4c2c2",
            
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Diet and Nutrition<br/>Let Your Food Heal You</h1></div>

// <div
//           style={{
//             backgroundImage: 'url("./img2/councilling1.jpeg")',
//             backgroundSize: 'cover',
           
            
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Counseling<br/>Remove | Restart | Uninstall &amp; Install | Reboot</h1></div>

// <div
//           style={{
//             backgroundImage: 'url("./img2/wellnesscorp2.jpg")',
//             backgroundSize: 'cover',
           
            
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Wellness to Corporate<br/>Integrated Clinic | Yoga | Workshop | Seminars | Talks</h1></div>


// <div
//           style={{
//             backgroundImage: 'url("./neturpothy11.webp")',
//             backgroundSize: '460px ',
      
//             backgroundColor: "#F5DAD2",
//           }}
//           className="slider-content zoom-effect"
//         ><h1 className='responsive_heading' style={{fontSize:"21px",paddingTop:"17px"}}>Naturopathy<br/>Nature Cures You</h1></div>
//         {/* ... other slide elements ... */}
//       </div>
//     </div>
//   );
// };

// export default HomeSliderTrail;





// import React, { useState, useEffect } from 'react';
// import './Homeslider.css';

// const Slideshow = () => {
//   const [slideIndex, setSlideIndex] = useState(0);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setSlideIndex((prevIndex) => (prevIndex + 1) % 3);
//     }, 5000); // Change image every 5 seconds
//     return () => clearTimeout(timer);
//   }, [slideIndex]);

//   const plusSlides = (n) => {
//     setSlideIndex((prevIndex) => (prevIndex + n + 3) % 3);
//   };

//   const currentSlide = (n) => {
//     setSlideIndex(n);
//   };

//   return (
//     <div>
//       <div className="slideshow-container">
//         <div className={`mySlides fade ${slideIndex === 0 ? 'active' : ''}`}>
//           <div className="numbertext">1 / 3</div>
//           <div className="image-container">
//             <picture>
//               <source media="(min-width: 769px)" srcSet="./../slider/3.1-removebg-preview.png" />
//               <img src="./../slider/3.1-removebg-preview.png" alt="Yoga your health" />
//             </picture>
//             <div className="text">Yoga your health</div>
//           </div>
//         </div>

//         <div className={`mySlides fade ${slideIndex === 1 ? 'active' : ''}`}>
//           <div className="numbertext">2 / 3</div>
//           <div className="image-container">
//             <picture>
//               <source media="(min-width: 769px)" srcSet="./2.png" />
//               <img src="slider/wellnesscorp2-removebg-preview.png" alt="Yoga your health" />
//             </picture>
//             <div className="text">Yoga your health</div>
//           </div>
//         </div>

//         <div className={`mySlides fade ${slideIndex === 2 ? 'active' : ''}`}>
//           <div className="numbertext">3 / 3</div>
//           <div className="image-container">
//             <picture>
//               <source media="(min-width: 769px)" srcSet="./3.png" />
//               <img src="slider/slider_5-removebg-preview.png" alt="Yoga your health" />
//             </picture>
//             <div className="text">Yoga your health</div>
//           </div>
//         </div>

//         <a className="prev" onClick={() => plusSlides(-1)}>❮</a>
//         <a className="next" onClick={() => plusSlides(1)}>❯</a>
//       </div>
//       <br />

//       <div style={{ textAlign: 'center' }}>
//         <span className={`dot ${slideIndex === 0 ? 'active' : ''}`} onClick={() => currentSlide(0)}></span>
//         <span className={`dot ${slideIndex === 1 ? 'active' : ''}`} onClick={() => currentSlide(1)}></span>
//         <span className={`dot ${slideIndex === 2 ? 'active' : ''}`} onClick={() => currentSlide(2)}></span>
//       </div>
//     </div>
//   );
// };

// export default Slideshow;



import React, { useState, useEffect } from 'react';
import './HomeSliderTrail.css';

const App = () => {
  const [slideIndex, setSlideIndex] = useState(0);

  const slides = [
    {
      src: './slider/1.png',
      alt: 'Yoga your health',
      preview: './slider/3.1-removebg-preview.png',
    },
    {
      src: './slider/2.png',
      alt: 'Yoga your health',
      preview: './slider/wellnesscorp2-removebg-preview.png',
    },
    {
      src: './slider/3.png',
      alt: 'Yoga your health',
      preview: './slider/slider_5-removebg-preview.png',
    },
  ];

  const plusSlides = (n) => {
    setSlideIndex((prevIndex) => (prevIndex + n + slides.length) % slides.length);
  };

  const currentSlide = (n) => {
    setSlideIndex(n - 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div>
      <div className="slideshow-container1">
        {slides.map((slide, index) => (
          <div className={`mySlides fades ${index === slideIndex ? 'show' : ''}`} key={index}>
            <div className="numbertext">{index + 1} / {slides.length}</div>
            <div className="image-container1">
              <picture>
                <source media="(min-width: 769px)" srcSet={slide.src} />
                <img src={slide.preview} alt={slide.alt} />
              </picture>
              <div style={{ color: `#ffffff`,fontSize: `40px`,fontWeight: '1200',padding: `8px 12px`,  position: 'absolute',left: '10%',top: '50%',transform: `translate(0, -50%)`,textAlign: 'left'}}>{slide.alt}</div>
            </div>
          </div>
        ))}
        <a className="prev1" onClick={() => plusSlides(-1)}>❮</a>
        <a className="next1" onClick={() => plusSlides(1)}>❯</a>
      </div>
      <br />
      <div style={{ textAlign: 'center' }}>
        {slides.map((_, index) => (
          <span
            className={`dot1 ${index === slideIndex ? 'active' : ''}`}
            onClick={() => currentSlide(index + 1)}
            key={index}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default App;