"use client";
import React from "react";
import "./styles.css";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

const TestimonialTwo = () => {
  const swiperOption = {
    slidesPerView: 2,
    mousewheel: true,
    spaceBetween: 30,
    slidesPerGroup: 2,
    loop: true,
    navigation: {
      nextEl: ".swiper-nav-control .swiper-button-next",
      prevEl: ".swiper-nav-control .swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      640: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 25,
      },
      1142: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
    },
  };

  const TestimonialData = [
    {
      id: 1,
      authorImg: "/assets/images/code-root/1.jpg",
      authorName: "Vignesh Kumar Ezhilarasan",
      authorTitle: "Founder | Director @ ALPINE PRO HEALTH LLP",
      // quoteTitle: "Best Template for SAAS Company!",
      authorQuote:
        "The outcomes of streamlining our HCC code reviews and ICD-10-CM coding with Encipher Health's Cogent AI have been astounding! Every review is completed faster with the automated chart review solution, saving our productive time. Along with MEAT criteria, I also receive a thorough HCC summary report that helps with accuracy with every submission.",
    },
    {
      id: 2,
      authorImg: "/assets/images/code-root/1.jpg",
      authorName: "Priyadharshini",
      authorTitle: "Coding Manager @ 247 HealthMedPro",
      // quoteTitle: "It is undeniably good!",
      authorQuote:
        "Encipher Health's Cogent AI has been a game-changer for our organization. The automated chart reviews and detailed HCC summary reports have streamlined our coding processes, significantly improving accuracy and turnaround time. Encipher Health's expertise and innovative solutions have been invaluable in optimizing our healthcare operations and maximizing productivity.",
    },
    {
      id: 3,
      authorImg: "/assets/images/code-root/1.jpg",
      authorName: "Logesh Ramesh",
      authorTitle: "Technical Manger @ 3470 Health",
      // quoteTitle: "The Best Template You Got to Have it!",
      authorQuote:
        "Encipher Health's automation of risk adjustment coding and anesthesia coding has been a transformative and game-changing addition for Alpine Pro Health. Their cutting-edge solutions not only enhance accuracy but also significantly boost efficiency, making our coding processes more streamlined, reliable, and highly effective. A crucial and invaluable partner in advancing healthcare operations.",
    },
    {
      id: 4,
      authorImg: "/assets/images/code-root/1.jpg",
      authorName: "Vignesh Kumar Ezhilarasan",
      authorTitle: "Founder @ ALPINE PRO HEALTH LLP",
      // quoteTitle: "Best Template for SAAS Company!",
      authorQuote:
        "The outcomes of streamlining our HCC code reviews and ICD-10-CM coding with Encipher Health's Cogent AI have been astounding! Every review is completed faster with the automated chart review solution, saving our productive time. Along with MEAT criteria, I also receive a thorough HCC summary report that helps with accuracy with every submission.",
    },
  ];

  return (
    <>
      <section
        className={`testimonial-section  ptb-120`}
        style={{ background: "#002147", padding: "50px 0px" }}
      >
        <div className="container">
          <div className="row justify-content-center align-content-center">
            <div className="col-md-10 col-lg-6">
              <div className="section-heading text-center">
                <h4 className="h5 font-nunito text-warning">Testimonial</h4>
                <h2 className="font-nunito text-white mb-3">
                  Our Customers Say it Best!
                </h2>
                <p
                  className="font-nunito text-white text-justify"
                  // style={{ textAlign: "justify" }}
                >
                  Your journey to Encipher Health starts now. Schedule a
                  consultation to begin the process of empowering revenue growth
                  With AI.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="position-relative">
                <Swiper {...swiperOption} modules={[Navigation]}>
                  {TestimonialData.map((data, i) => (
                    <SwiperSlide key={i + 1}>
                      <div
                        className={`p-5 rounded-custom position-relative border border-2 bg-custom-light text-white `}
                        style={{ borderRadius: "20px" }}
                      >
                        <img
                          src="/assets/images/code-root/quotes-dot.svg"
                          alt="quotes"
                          width="100"
                          className="position-absolute left-0 top-0 z--1 p-3"
                          style={{ width: "21%" }}
                        />
                        <div className="d-flex mb-32 align-items-center">
                          <img
                            width={60}
                            height={60}
                            src={data.authorImg}
                            className="img-fluid rounded"
                            alt="user"
                          />
                          <div className="author-info ms-3">
                            <h6 className="mb-0 text-start">
                              {data.authorName}
                            </h6>
                            <small>{data.authorTitle}</small>
                          </div>
                        </div>
                        <blockquote style={{ marginLeft: "10px" }}>
                          <h6 className="text-start">{data.quoteTitle}</h6>
                          <p className="text-start">{data.authorQuote}</p>
                        </blockquote>
                        {/* <Rating /> */}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="swiper-nav-control">
                  <span className="swiper-button-next"></span>
                  <span className="swiper-button-prev"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TestimonialTwo;
