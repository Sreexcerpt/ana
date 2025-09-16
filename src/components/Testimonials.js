import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.min.css';
import 'owl.carousel/dist/assets/owl.theme.default.min.css';
import img1 from "../img/test 1.jpg";
import img2 from "../img/test 2.jpg";
import img3 from "../img/test 3.jpg";
import img4 from "../img/test 4.jpg";
import img5 from "../img/test5.jpg";
import img6 from "../img/test 6.1.jpg";
import img7 from "../img/test 7.1.jpg";



const Testimonials=()=> {
  return (
    <div class="testimonial wow fadeInUp" data-wow-delay="0.2s">
            <div class="container">
                <div class="section-header text-center">
                    <p></p>
                    <h2>Yoga Training..</h2>
                </div>
                {/* <div class="owl-carousel testimonials-carousel">
                    <div class="testimonial-item">
                        <div class="testimonial-img">
                            <img src="img/testimonial-1.jpg" alt="Image"/>
                        </div>
                        <div class="testimonial-text">
                            <p>
                                Lorem ipsum dolor sit amet consec adipis elit. Etiam accums lacus eget velit tincid, quis suscip justo dictum.
                            </p>
                            <h3>Customer Name</h3>
                            <h4>Profession</h4>
                        </div>
                    </div>
                    <div class="testimonial-item">
                        <div class="testimonial-img">
                            <img src="img/testimonial-2.jpg" alt="Image"/>
                        </div>
                        <div class="testimonial-text">
                            <p>
                                Lorem ipsum dolor sit amet consec adipis elit. Etiam accums lacus eget velit tincid, quis suscip justo dictum.
                            </p>
                            <h3>Customer Name</h3>
                            <h4>Profession</h4>
                        </div>
                    </div>
                    <div class="testimonial-item">
                        <div class="testimonial-img">
                            <img src="img/testimonial-3.jpg" alt="Image"/>
                        </div>
                        <div class="testimonial-text">
                            <p>
                                Lorem ipsum dolor sit amet consec adipis elit. Etiam accums lacus eget velit tincid, quis suscip justo dictum.
                            </p>
                            <h3>Customer Name</h3>
                            <h4>Profession</h4>
                        </div>
                    </div>
                    <div class="testimonial-item">
                        <div class="testimonial-img">
                            <img src="img/testimonial-4.jpg" alt="Image"/>
                        </div>
                        <div class="testimonial-text">
                            <p>
                                Lorem ipsum dolor sit amet consec adipis elit. Etiam accums lacus eget velit tincid, quis suscip justo dictum.
                            </p>
                            <h3>Customer Name</h3>
                            <h4>Profession</h4>
                        </div>
                    </div>
                </div> */}
                <OwlCarousel className='owl-theme' items="3" autoplay nav dots loop style={{width:"100%"}}>
                        <div className='item'>
                            <img src ={img1} alt='1' />
                        </div>
                        <div className='item'>
                            <img src ={img2} alt='2'  />
                        </div>
                        <div className='item'>
                            <img src ={img3} alt='3'  />
                        </div>
                        <div className='item'>
                            <img src ={img4} alt='4'  />
                        </div>
                        <div className='item'>
                            <img src ={img5} alt='5'  />
                        </div>
                        <div className='item'>
                            <img src ={img6} alt='6'  />
                        </div>
                        <div className='item'>
                            <img src ={img7} alt='7'  />
                        </div>
                </OwlCarousel>

            </div>
        </div>
  )
}

export default Testimonials;