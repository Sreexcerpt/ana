import React,{useEffect} from 'react'
import { MdKeyboardDoubleArrowRight } from "react-icons/md";


function Blogs() {
    useEffect(() => {
        window.scrollTo(0, 0); // Scrolls to the top of the page
    }, []);
  return (
    <>
    
    <div className="page-header-blogs">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <h2>Price</h2>
                    </div>
                    <div className="col-12">
                        <a href="">Home</a>
                        <a href=""><MdKeyboardDoubleArrowRight/>Price</a>
                    </div>
                </div>
            </div>
        </div>

        <div className="blog">
    <div className="container">
        <div className="section-header text-center wow zoomIn" data-wow-delay="0.1s">
            <p>From Blog</p>
            <h2>Latest Yogaasdfg Article</h2>
        </div>
        <div className="owl-carousel blog-carousel wow fadeInUp" data-wow-delay="0.1s">
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-1.jpg" alt="Blog"/>
                </div>
                <div className="blog-img">
                    <img src="img/blog-1.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-2.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-3.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-4.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-5.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
            <div className="blog-item">
                <div className="blog-img">
                    <img src="img/blog-6.jpg" alt="Blog"/>
                </div>
                <div className="blog-text">
                    <h2>Lorem ipsum dolor</h2>
                    <div className="blog-meta">
                        <p><i className="far fa-list-alt"></i>Body Fitness</p>
                        <p><i className="far fa-calendar-alt"></i>01-Jan-2045</p>
                        <p><i className="far fa-comments"></i>5</p>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet elit. Neca pretim miura bitur facili ornare velit non vulpte liqum metus tortor
                    </p>
                    <a className="btn" href="">Read More <i className="fa fa-angle-right"></i></a>
                </div>
            </div>
        </div>
    </div>
</div>
<div className="blog-img">
                    <img src="img/blog-1.jpg" alt="Blog"/>
                </div>

       
    </>
  )
}

export default Blogs;