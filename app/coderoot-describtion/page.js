/* eslint-disable @next/next/no-img-element */
import React from "react";
import "./styles.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

const HeroSectionFourth = ({ bgDark }) => {
  return (
    <section
      className={`hero-section contenttopbottom   ${
        bgDark ? "bg-dark" : "bg-white"
      }`}
      style={{
        background:
          "url('/shape/dot-dot-wave-shape.svg')no-repeat bottom center",
      }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          <div className="col-xl-5 col-lg-5">
            <div className="welcome2-textarea">
              <h2 className="font-outfit font-ELogo256 weight-600 lineh-64 color-1 fs-1 text-danger">
                CodeRoot
              </h2>

              <h3 className="font-outfit font-ELogo256 weight-600 lineh-35 color-17 mb-2">
                Automate coding tasks to enhance accuracy and efficiency
              </h3>
              <p className="font-16 lineh-26 color-17 weight-400 font-outfit mb-4">
                Streamlining coding processes with CodeRoot significantly
                enhances efficiency by automating code assignments and reducing
                manual effort. This innovative solution not only boosts
                productivity but also ensures compliance with the latest coding
                standards, leading to improved financial outcomes for healthcare
                organizations.
              </p>
              <p className="font-16 lineh-26 color-17 weight-400 font-outfit mb-2">
                By minimizing administrative burdens, CodeRoot allows healthcare
                professionals to focus more on patient care, ultimately
                enhancing the quality of services provided. With advanced coding
                automation, CodeRoot offers real-time validation and seamless
                integration.
              </p>
              <div className="about3-listarea">
                <div className="row">
                  <div
                    className="col-lg-6"
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                    <div className="about3-author-list margin-t32 margin-b12">
                      <ul style={{ paddingLeft: "0px" }}>
                        <li className="">
                          <div className="d-flex">
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{
                                marginRight: "3px",
                                color: "rgb(39, 54, 255)",
                                marginBottom: "16px",
                              }}
                            />
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Increased Productivity
                            </span>
                          </div>
                        </li>
                        <li>
                          <div className="d-flex">
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{
                                marginRight: "3px",
                                color: "rgb(39, 54, 255)",
                                marginBottom: "16px",
                              }}
                            />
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
                    <div className="about3-author-list  subtypechhange margin-t32 margin-b12">
                      <ul style={{ paddingLeft: "0px" }}>
                        <li>
                          <div className="d-flex">
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{
                                marginRight: "3px",
                                color: "rgb(39, 54, 255)",
                                marginBottom: "16px",
                              }}
                            />
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Compliance Assurance
                            </span>
                          </div>
                        </li>
                        <li>
                          <div className="d-flex">
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{
                                marginRight: "3px",
                                color: "rgb(39, 54, 255)",
                                marginBottom: "16px",
                              }}
                            />
                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                              Real-Time Validation
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-xl-6 col-lg-6 mt-4 mt-xl-0">
            <div className="hero-img-wrap position-relative">
            
              <div className="hero-img-wrap position-relative">
                <div className="hero-screen-wrap">
                  <div className="phone-screen">
                    <img
                      src="/assets/images/code-root/coderoot-bacground.png"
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
                      src="/assets/images/code-root/coderoot-desription -mage.png"
                      alt="hero "
                      className="position-relative img-fluid rounded-custom"
                      style={{
                        borderRadius: "20px",
                        boxShadow:
                          "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          <div
            className="col-lg-6"
            data-aos="zoom-out"
            data-aos-duration={1000}
          >
            <div className="about-author-imges">
              <div className="about1-img">
                <img
                  src="/assets/images/code-root/coderoot-description-image.png"
                  alt="noImage"
                  className="about-img"
                  style={{
                    borderRadius: "20px",
                    boxShadow:
                      "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
                  }}
                />
                <img
                  src="/assets/images/cogentai/elementor-4.png"
                  alt="elementor-4"
                  className="elementor-4"
                />
              </div>
              <div
                style={{ display: "flex", justifyContent: "center" }}
                className="about2-img"
                data-aos="fade-up"
                data-aos-duration={1200}
              >
                <img
                  src="/assets/images/code-root/coderoot-bacground.png"
                  alt="noImage"
                  className="about-img2 aniamtion-key-2 "
                  style={{
                    width: "250px",
                    borderRadius: "20px",
                    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                    marginTop: "50px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFourth;
