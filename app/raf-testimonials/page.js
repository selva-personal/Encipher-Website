"use client";
import React, { useRef, useEffect } from "react";
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
import { StarFilled } from "@ant-design/icons";
import "swiper/css";
import "swiper/css/navigation";
import "./styles.css";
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
    {
      name: "Vignesh Kumar Ezhilarasan",
      role: " Founder @ ALPINE PRO HEALTH LLP",
      paragraph:
        "Encipher Health's automation of risk adjustment coding and anesthesia coding has been a transformative addition for Alpine Pro Health. Their cutting-edge solutions not only enhance accuracy but also boost efficiency, making our coding processes more streamlined and highly effective. A crucial partner in advancing healthcare operations",
    },
    {
      name: "Priyadharshini",
      role: "Coding Manager @ 247 HealthMedPro",
      paragraph:
        "The outcomes of streamlining our HCC code reviews and ICD-10-CM coding with Encipher Health's Cogent AI have been astounding! Every review is completed faster with the automated chart review solution, saving our productive time. Along with MEAT criteria, I also receive a thorough HCC summary report that helps with accuracy with every submission.",
    },
    // {
    //   name: "Logesh Ramesh",
    //   role: "3470",
    //   paragraph:
    //     "Encipher Health's Cogent AI has been a game-changer for our organization. The automated chart reviews and detailed HCC summary reports have streamlined our coding processes, significantly improving accuracy and turnaround time. Encipher Health's expertise and innovative solutions have been invaluable in optimizing our healthcare operations and maximizing productivity.",
    // },
  ];

  return (
    <section className="testimonial-section bg-light ptb-120">
      <div className="container">
        <div className="row justify-content-center align-content-center">
          <div className="col-md-10 col-lg-6">
            <div className="section-heading text-center">
              <h4 className="h5 font-nunito">Testimonial</h4>
              <h2 className="font-nunito">Our Customers Say it Best</h2>
              <p className="font-nunito">
                Your journey to Encipher Health starts now. Schedule a
                consultation to begin the process of Empowering Revenue Growth
                With AI.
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
                        <p>{testimonial.paragraph.toString()}</p>
                        <div className="author d-flex">
                          <div className="author-img me-3">
                            <img
                              src="/assets/images/raf-totalizer/author3.jpg"
                              alt="author "
                              className="rounded-circle"
                              width={60}
                              height={60}
                            />
                          </div>
                          <div className="author-info author-info1">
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
