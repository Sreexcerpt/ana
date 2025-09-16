import React from 'react'
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import './Testimonials.css';

const testimonialss = [
    {
      id: 1,
      name: 'John Doe',
      image: 'img/blog-1.jpg', // Replace with the actual image path
      review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    },
    {
        id: 2,
        name: 'John Doe',
        image: 'img/blog-2.jpg', // Replace with the actual image path
        review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      },
      {
        id: 3,
        name: 'John Doe',
        image: 'img/blog-3.jpg', // Replace with the actual image path
        review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      },
      {
        id: 4,
        name: 'John Doe',
        image: 'img/blog-4.jpg', // Replace with the actual image path
        review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      },
    // Add more testimonial objects as needed
  ];

const Testimonialss = () => {
  return (
    <>
    <div className="testimonials-container">
      <h2>Testimonials</h2>
        <Carousel autoPlay={true} interval={2000}>
          {testimonialss.map((testimonial) => (
            <div key={testimonial.id}>
              <img src={testimonial.image} alt={testimonial.name} />
              <p>{testimonial.review}</p>
              <p>- {testimonial.name}</p>
            </div>
          ))}
        </Carousel>
        </div>
    </>
  )
}

export default Testimonialss
