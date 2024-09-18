/* eslint-disable @next/next/no-img-element */
import React from "react";
import HeroTitle from "../herotitle/page";
import "./styles.css";
import Link from "next/link";

const HeroSectionFourth = ({ bgDark }) => {
  return (
    <section
      className={`hero-section  mb-5 mt-5 ${bgDark ? "bg-dark" : "bg-white"}`}
      style={{
        background:
          "url('/shape/dot-dot-wave-shape.svg')no-repeat bottom center",
      }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          <div className="col-xl-5 col-lg-5">
            <div className="welcome2-textarea">
              <h2 className="font-outfit font-ELogo256 weight-600 lineh-64 color-17 mb-2 ">
                CodeRoot
              </h2>
              <h3 className="font-outfit font-ELogo256 weight-600 lineh-35 color-17 mb-2">
                Automate coding tasks to enhance accuracy and efficiency
              </h3>
              <p className="font-16 lineh-26 color-17 weight-400 font-outfit mb-2">
                Streamlining coding processes with CodeRoot significantly
                enhances efficiency by automating code assignments and reducing
                manual effort. This innovative solution not only boosts
                productivity but also ensures compliance with the latest coding
                standards, leading to improved financial outcomes for healthcare
                organizations. By minimizing administrative burdens, CodeRoot
                allows healthcare professionals to focus more on patient care,
                ultimately enhancing the quality of services provided. With
                advanced coding automation, CodeRoot offers real-time validation
                and seamless integration.
              </p>
              <div className="about3-listarea">
                <div className="row">
                  <div
                    className="col-lg-6"
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                    <div className="about3-author-list margin-t32 margin-b12">
                      <ul>
                        <li className="">
                          <div className="d-flex">
                            <span className="check3-icon margin-b">
                              <i className="fa-solid fa-check" />
                            </span>
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Increased Productivity
                            </span>
                          </div>
                        </li>
                        <li>
                          <div className="d-flex">
                            <span className="check3-icon margin-b">
                              <i className="fa-solid fa-check" />
                            </span>
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Reduced Manual Effort
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div
                    className="col-lg-6"
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                    <div className="about3-author-list  subtypechhange">
                      <ul>
                        <li>
                          <div className="d-flex">
                            <span className="check3-icon margin-b">
                              <i className="fa-solid fa-check" />
                            </span>
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Compliance Assurance
                            </span>
                          </div>
                        </li>
                        <li>
                          <div className="d-flex">
                            <span className="check3-icon margin-b">
                              <i className="fa-solid fa-check" />
                            </span>
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              MCompliance Assurance
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="theme-btn4 margin-t32 d-inline-block margn-left"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <Link
                  href="/contact"
                  className="theme-btn5 font-outfit font-14  weight-700 "
                  style={{ marginRight: "10px" }}
                >
                  Get Start{" "}
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6 mt-4 mt-xl-0">
            <div className="hero-img-wrap position-relative">
              {!bgDark && (
                <ul className="position-absolute animate-element parallax-element shape-service hide-medium">
                  {/* <li className="layer" data-depth="0.03">
                    <img
                      src="/color-shape/image-1.svg"
                      alt="shape"
                      className="img-fluid position-absolute color-shape-1"
                    />
                  </li> */}
                  <li className="layer" data-depth="0.02">
                    <img
                      src="/color-shape/feature-2.svg"
                      alt="shape"
                      className="img-fluid position-absolute color-shape-2 z-5"
                    />
                  </li>
                  {/* <li className="layer" data-depth="0.03">
                    <img
                      src="/color-shape/feature-3.svg"
                      alt="shape"
                      className="img-fluid position-absolute color-shape-3"
                    />
                  </li> */}
                </ul>
              )}
              <div className="hero-img-wrap position-relative">
                <div className="hero-screen-wrap">
                  <div className="phone-screen">
                    <img
                      src="/assets/images/code-root/coderootlog.png"
                      alt="hero"
                      className="position-relative img-fluid"
                      style={{
                        boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                        borderRadius: "20px",
                      }}
                    />
                  </div>
                  <div className="mac-screen">
                    <img
                      src="/assets/images/code-root/mac-screen.png"
                      alt="hero "
                      className="position-relative img-fluid rounded-custom"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFourth;
