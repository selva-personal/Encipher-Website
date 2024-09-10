"use client";
import React, { useRef, useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import { StarFilled } from "@ant-design/icons";
import "swiper/css";
import "swiper/css/navigation";

const TestimonialFive = () => {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current) {
      new Swiper(swiperRef.current, {
        modules: [Navigation],
        slidesPerView: 3,
        speed: 700,
        spaceBetween: 30,
        slidesPerGroup: 2,
        loop: true,
        breakpoints: {
          320: { slidesPerView: 1 },
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 2, spaceBetween: 25 },
          1142: { slidesPerView: 3, spaceBetween: 30 },
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });
    }
  }, []);

  const testimonials = [
    { name: "Alex Loverty", role: "Product Designer" },
    { name: "Aminul Islam", role: "Product Designer" },
    { name: "Neaj Morshed", role: "FrontEnd Developer" },
    { name: "John Doe", role: "UX Designer" },
    { name: "Jane Smith", role: "Backend Developer" },
  ];

  return (
    <section className="testimonial-section bg-light ptb-120">
      <div className="container">
        <div className="row justify-content-center align-content-center">
          <div className="col-md-10 col-lg-6">
            <div className="section-heading text-center">
              <h4 className="h5">Testimonial</h4>
              <h2>What's Clients Say</h2>
              <p>
                Credibly grow premier ideas rather than bricks-and-clicks
                strategic theme areas distributed for stand-alone web-readiness.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="position-relative w-100">
              <div ref={swiperRef} className="swiper">
                <div className="swiper-wrapper">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="swiper-slide">
                      <div className="p-4 bg-white rounded-custom position-relative shadow-sm borderRadius">
                        <p>
                          Pellentesque nec nam aliquam sem. Ultricies lacus sed
                          turpis tincidunt id aliquet risus. Consequat nisl vel
                          pretium lectus quam id.
                        </p>
                        <div className="author d-flex">
                          <div className="author-info">
                            <h6 className="m-0">{testimonial.name}</h6>
                            <span>{testimonial.role}</span>
                            <ul className="review-rate mb-0 list-unstyled list-inline">
                              {[...Array(5)].map((_, i) => (
                                <li key={i} className="list-inline-item">
                                  <i className="text-warning">
                                    <StarFilled />
                                  </i>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="swiper-nav-control">
                  <div className="swiper-button-next"></div>
                  <div className="swiper-button-prev"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialFive;
