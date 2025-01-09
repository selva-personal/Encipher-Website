"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 1,
  spaceBetween: 30,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true,

  // Navigation
  // navigation: {
  //     nextEl: '.h1n',
  //     prevEl: '.h1p',
  // },

  // Pagination
  // pagination: {
  //     el: '.swiper-pagination',
  //     clickable: true,
  // },

  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    575: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    767: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    991: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    1199: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    1350: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
  },
};

export default function Testimonial6() {
  return (
    <div className="testimonial6-section-area section-padding5">
      <div className="container" style={{ marginBottom: "91px" }}>
        <div className="row align-items-center">
          <div
            className="col-lg-4"
            data-aos="fade-left"
            data-aos-duration={1200}
            style={{ marginRight: "50px" }}
          >
            <div className="text-testi">
              <span
                className="font-outfit font-16 lineh-16 weight-500  aropaln2 d-inline-block margin-b24"
                style={{ color: "#0D1FCF" }}
              >
                Testimonials
              </span>
              {/* <span className="trusts font-16 lineh-16 font-nunito weight-600 color-h5 d-inline-block">Testimonials</span> */}
              <h2
                className="font-lora font-44 lineh-52 weight-600 colorwel margin-b"
                style={{ fontSize: "30px" }}
              >
                Our Customers Say it Best!
              </h2>
              <p
                className="font-nunito font16 weight-500 color-nuni lineh-26 margin-b30"
                style={{ textAlign: "justify" }}
              >
                Your journey to Encipher Health starts now. Schedule a
                consultation to begin the process of Empowering Revenue Growth
                With AI.
              </p>
            </div>
          </div>
          <div
            className="col-lg-8 mobile-section"
            data-aos="fade-right"
            data-aos-duration={1400}
            style={{ width: "59.666667%" }}
          >
            <Swiper
              {...swiperOptions}
              className="testomonial2-carousel-area1 owl-carousel owl5-carousel"
            >
              <SwiperSlide
                className="testimonial-autor-area  "
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div className="qutio1 margin-b">
                  {/* <img src="/assets/images/icons/quito12.png" alt="noImage" /> */}
                </div>
                <div className="star-list">
                  <ul>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                  </ul>
                </div>
                <p className="font-nunito font-18 lineh-28 weight-600 color37 margin-b24 margin-t">
                  “Encipher Health's automation of risk adjustment coding and
                  anesthesia coding has been a transformative addition for
                  Alpine Pro Health. Their cutting-edge solutions not only
                  enhance accuracy but also boost efficiency, making our coding
                  processes more streamlined and effective. A crucial partner in
                  advancing healthcare operations.”
                </p>
                <div className="border-4 margin-b24" />
                <div className="mans-author">
                  <div className="mans">
                    {/* <img src="/assets/images/sectionimg/Untitled design 7.png" alt="noImage" /> */}
                  </div>
                  <div className="names-text">
                    <h3
                      className="font-16 font-nunito lineh-16 color37 weight-600 margin-b11"
                      style={{ textAlign: "left" }}
                    >
                      Vignesh Kumar Ezhilarasan{" "}
                    </h3>
                    <p className="font-14 weight-500 color-26 font-nunito ">
                      Founder | Director @ ALPINE PRO HEALTH LLP
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide
                className="testimonial-autor-area"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div className="qutio1 margin-b">
                  {/* <img src="/assets/images/icons/quito12.png" alt="noImage" /> */}
                </div>
                <div className="star-list">
                  <ul>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                  </ul>
                </div>
                <p className="font-nunito font-18 lineh-28 weight-600 color37 margin-b24 margin-t">
                  “The outcomes of streamlining our HCC code reviews and
                  ICD-10-CM coding with Encipher Health's Cogent AI have been
                  astounding! Every review is completed faster with the
                  automated chart review solution, saving our productive time.
                  Along with MEAT criteria, I also receive a thorough HCC
                  summary report that helps with accuracy with every
                  submission.”
                </p>
                <div className="border-4 margin-b24" />
                <div className="mans-author">
                  <div className="mans">
                    {/* <img src="/assets/images/sectionimg/Untitled design 7.png" alt="noImage" /> */}
                  </div>
                  <div className="names-text">
                    <h3
                      className="font-16 font-nunito lineh-16 color37 weight-600 margin-b11"
                      style={{ textAlign: "left" }}
                    >
                      Priyadharshini
                    </h3>
                    <p className="font-14 weight-500 color-26 font-nunito ">
                      Coding Manager @ 247 HealthMedPro
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide
                className="testimonial-autor-area"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div className="qutio1 margin-b">
                  {/* <img src="/assets/images/icons/quito12.png" alt="noImage" /> */}
                </div>
                <div className="star-list">
                  <ul>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                    <li>
                      <span className="color-24">
                        <i className="fa-solid fa-star" />
                      </span>
                    </li>
                  </ul>
                </div>
                <p className="font-nunito font-18 lineh-28 weight-600 color37 margin-b24 margin-t">
                  “Encipher Health's automation of risk adjustment coding and
                  anesthesia coding has been a transformative and game-changing
                  addition for Alpine Pro Health. Their cutting-edge solutions
                  not only enhance accuracy but also significantly boost
                  efficiency, making our coding processes more streamlined,
                  reliable, and highly effective. A crucial and invaluable
                  partner in advancing healthcare operations.”
                </p>
                <div className="border-4 margin-b24" />
                <div className="mans-author">
                  <div className="mans">
                    {/* <img src="/assets/images/sectionimg/Untitled design 7.png" alt="noImage" /> */}
                  </div>
                  <div className="names-text">
                    <h3
                      className="font-16 font-nunito lineh-16 color37 weight-600 margin-b11"
                      style={{ textAlign: "left" }}
                    >
                      Logesh Ramesh
                    </h3>
                    <p className="font-14 weight-500 color-26 font-nunito ">
                      Technical Manger @ 3470
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
