"use client";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import "./styles.css";

const EventTwo = ({ bgDark }) => {
  const [showFirstList, setShowFirstList] = useState(true);
  const handleLeftClick = () => {
    setShowFirstList(true);
  };

  const handleRightClick = () => {
    setShowFirstList(false);
  };
  return (
    <>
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
                <h1
                  className="font-outfit font-ELogo256 weight-600 lineh-64 fs-1 color-1 "
                  style={{ color: "#ff3951" }}
                >
                  Conrad AI
                </h1>

                <h2 className="font-outfit font-ELogo256 weight-600 lineh-35 fs-2 color-17 mb-2">
                  Transforming Radiology with Advanced Automation and AI
                </h2>
                <p className="font-16 lineh-26 color-17 weight-400 font-outfit mb-2">
                  Conrad AI is a cutting-edge radiology automation tool designed
                  to elevate diagnostic accuracy and streamline radiology
                  workflows. As the healthcare landscape shifts towards
                  value-based care, Conrad AI addresses the pressing need for
                  efficiency and precision in radiology practices. The tool
                  leverages advanced artificial intelligence to optimize every
                  stage of the radiology workflow, from image acquisition and
                  quality control to results processing and presentation.
                </p>
                <p className="font-16 lineh-26 color-17 weight-400 font-outfit mb-2">
                  Radiology relies on precise documentation and coding for
                  billing; AI tools like Conrad AI enhance accuracy and
                  efficiency significantly.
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
                                Enhanced Patient Care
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
                                Streamlined Workflow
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
                                Regulatory Compliance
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
                                Support for Value-Based Care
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
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
              <div className="about-author-imges">
                <div className="about1-img">
                  <img
                    src="/assets/images/conrodai/conrad-description-image.png"
                    alt="conrad-description-image"
                    className="about-img"
                    style={{ borderRadius: "20px" }}
                  />
                  <img
                    src="/assets/images/cogentai/elementor-4.png"
                    alt="elementor-4"
                    className="elementor-4"
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "50px",
                  }}
                  className="about2-img"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <img
                    src="/assets/images/conrodai/conradai-logo.png"
                    alt="conrad-ai-logo"
                    className="about-img2 aniamtion-key-2 "
                    style={{ width: "250px" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EventTwo;
