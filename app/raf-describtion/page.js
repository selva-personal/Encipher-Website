/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import HeroTitle from "../herotitle/page";
import "./styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

const RAFContent = () => {
  return (
    <section
      className="hero-section  position-relative overflow-hidden"
      style={{ padding: "80px 0px 120px 0px" }}
      //   style={{
      //     background: "url('/shape/color-particles-2.svg') no-repeat center top",
      //   }}
    >
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="">
            <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
                style={{}}
              >
                <div
                  className="case-study-header text-center margin-b60"
                  style={{ marginBottom: "23px" }}
                >
                  <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 mb-4">
                    Accurate{" "}
                    <span style={{ color: "rgb(255, 57, 81)" }}>RAF</span>{" "}
                    scoring ensures compliance and optimizes reimbursements
                  </h1>

                  <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24">
                    Enhance value-based outcomes using AI-driven risk adjustment
                    to reliably assess patient health at care points.
                  </p>

                  <div className="moblieviewparagraph">
                    <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24 ">
                      Accurately determining the Risk Adjustment Factor (RAF)
                      Score on the initial attempt is crucial for healthcare
                      organizations. It not only helps maintain efficient
                      operational processes but also ensures compliance with
                      regulations, secures appropriate reimbursements, and
                      ultimately enhances patient well-being across all aspects
                      of risk-adjusted care delivery.
                    </p>

                    {/* <div>
                      <img
                        src="/assets/images/raf-totalizer/rams.png"
                        alt="Alternative content for small screens"
                        className="smallScreenImage"
                      />

                      <div className="bigScreenFormula">
                        <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b10 colorp">
                          The formula to calculate{" "}
                          <b>Risk Adjusted Measure Score(RAMS)</b> is:
                        </p>
                        <div className="formulaContainer margin-b24">
                          <div className="formulatTitle">
                            {" "}
                            <b>RAMS &#61;</b>
                          </div>
                          <div className="formulaborder">
                            <div className="formulaOutcomes">
                              <b>Expected Outcomes </b>
                            </div>
                            <div className="border31" />
                            <div>
                              <b>Actual Outcomes</b>
                            </div>
                          </div>
                          <div className="formulaAverage">
                            <b>&times; National Average</b>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24">
                      By leveraging advanced tools and analytics, healthcare
                      providers can enhance the accuracy of their RAF scores,
                      leading to better financial and health outcomes.
                    </p>
                    <div className="about3-listarea ">
                      <div className="row">
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-author-list margin-t32 margin-b12 ">
                            <ul>
                              <li className="">
                                <div className="d-flex">
                                  {/* <span className="check3-icon margin-b">
                                    <i className="fa-solid fa-check" />
                                  </span> */}
                                  <FontAwesomeIcon
                                    icon={faCircleCheck}
                                    style={{
                                      marginRight: "3px",
                                      color: "rgb(39, 54, 255)",
                                      marginBottom: "16px",
                                    }}
                                  />
                                  <span
                                    className="freedom font-nunito font-16 lineh-16 color-ni weight-600"
                                    style={{ textAlign: "start" }}
                                  >
                                    Financial Reimbursement
                                  </span>
                                </div>
                              </li>
                              <li>
                                <div className="d-flex">
                                  {/* <span className="check3-icon margin-b">
                                    <i className="fa-solid fa-check" />
                                  </span> */}
                                  <FontAwesomeIcon
                                    icon={faCircleCheck}
                                    style={{
                                      marginRight: "3px",
                                      color: "rgb(39, 54, 255)",
                                      marginBottom: "16px",
                                    }}
                                  />
                                  <span
                                    className="freedom font-nunito font-16 lineh-16 color-ni weight-600"
                                    style={{ textAlign: "start" }}
                                  >
                                    MEAT Validation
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
                                  {/* <span className="check3-icon margin-b">
                                    <i className="fa-solid fa-check" />
                                  </span> */}
                                  <FontAwesomeIcon
                                    icon={faCircleCheck}
                                    style={{
                                      marginRight: "3px",
                                      color: "rgb(39, 54, 255)",
                                      marginBottom: "16px",
                                    }}
                                  />
                                  <span
                                    className="freedom font-nunito font-16 lineh-16 color-ni weight-600"
                                    style={{ textAlign: "start" }}
                                  >
                                    Data-Driven Insights
                                  </span>
                                </div>
                              </li>
                              <li>
                                <div className="d-flex">
                                  {/* <span className="check3-icon margin-b">
                                    <i className="fa-solid fa-check" />
                                  </span> */}
                                  <FontAwesomeIcon
                                    icon={faCircleCheck}
                                    style={{
                                      marginRight: "3px",
                                      color: "rgb(39, 54, 255)",
                                      marginBottom: "16px",
                                    }}
                                  />
                                  <span
                                    className="freedom font-nunito font-16 lineh-16 color-ni weight-600"
                                    style={{ textAlign: "left" }}
                                  >
                                    Accurate Risk Scoring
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
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-7"
                data-aos="zoom-out"
                data-aos-duration={1000}
              >
                <div className="position-relative">
                  <ul className="position-absolute animate-element parallax-element widget-img-wrap z-2">
                    <li className="layer" data-depth="0.04">
                      <div>
                        {" "}
                        <img
                          src="/assets/images/raf-totalizer/cms-hcc.png"
                          alt="widget-img"
                          className="img-fluid2 widget-img-1 position-absolute shadow-lg rounded-custom slide-animation"
                          style={{
                            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                            borderRadius: "20px",
                          }}
                        />
                      </div>
                    </li>
                    <li className="layer" data-depth="0.02">
                      <img
                        src="/assets/images/raf-totalizer/RAFTOTALIZER_LOGO_WEBSITE.png"
                        alt="widget-img"
                        className="img-fluid1 widget-img-3 position-absolute shadow-lg rounded-custom slide-animation"
                        style={{
                          borderRadius: "20px",
                          boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                        }}
                      />
                    </li>
                  </ul>
                  <img
                    src="/assets/images/raf-totalizer/raf-totalizer-landing-page.png"
                    alt="dashboard-img"
                    className="img-fluid position-relative rounded-custom mt-5"
                    style={{
                      borderRadius: "20px",
                      boxShadow:
                        "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
                    }}
                  />
                </div>
              </div>
              <div
                className="col-lg-5"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div className="about-pages-area about-pages2-area rafdeswebview">
                  <div className="about-textarea">
                    <p
                      className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24 "
                      style={{ textAlign: "start" }}
                    >
                      Accurately determining the Risk Adjustment Factor (RAF)
                      Score is crucial for healthcare organizations. It
                      streamlines operations, ensures regulatory compliance,
                      secures proper reimbursements, and enhances patient care
                      in risk-adjusted settings, ultimately improving overall
                      healthcare delivery and efficiency.
                    </p>
                    {/* <div>
                      <img
                        src="/assets/images/raf-totalizer/rams.png"
                        alt="Alternative content for small screens"
                        className="smallScreenImage"
                      />

                      <div className="bigScreenFormula">
                        <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b10 colorp">
                          The formula to calculate{" "}
                          <b>Risk Adjusted Measure Score(RAMS)</b> is:
                        </p>
                        <div className="formulaContainer margin-b24 font-outfit">
                          <div className="formulatTitle">
                            {" "}
                            <b>RAMS &#61;</b>
                          </div>
                          <div className="formulaborder">
                            <div className="formulaOutcomes">
                              <b>Expected Outcomes </b>
                            </div>
                            <div className="border31" />
                            <div>
                              <b>Actual Outcomes</b>
                            </div>
                          </div>
                          <div className="formulaAverage">
                            <b>&times; National Average</b>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    <p
                      className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24"
                      style={{ textAlign: "start" }}
                    >
                      By leveraging advanced tools and analytics, healthcare
                      providers can enhance the accuracy of their RAF scores,
                      leading to better financial and health outcomes.
                    </p>
                    {/* <div className="row">
                      <div className="col-lg-6">
                        <div className="uncommonlist">
                          <div className="listarea1">
                            <span>
                              <i className="fa-solid fa-check" />
                            </span>
                            <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                              Data-Driven Insights
                            </p>
                          </div>
                          <div className="listarea2">
                            <span className="check3-icon margin-b">
                              <i className="fa-solid fa-check" />
                            </span>
                            <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                              Annual Documentation
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="uncommonlist">
                          <div className="listarea1">
                            <span>
                              <i className="fa-solid fa-check" />
                            </span>
                            <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                              MEAT Framework
                            </p>
                          </div>
                          <div className="listarea2">
                            <span>
                              <i className="fa-solid fa-check" />
                            </span>
                            <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                              Cost Prediction
                            </p>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    <div className="about3-listarea">
                      <div className="row">
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-author-list margin-t32 margin-b12">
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
                                  <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600 ">
                                    Financial Reimbursement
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
                                    MEAT Validation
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
                                    Data-Driven Insights
                                  </span>
                                </div>
                              </li>
                              <li className="">
                                <div className="d-flex">
                                  {/* <span className="check3-icon margin-b">
                                    <i className="fa-solid fa-check" />
                                  </span> */}
                                  <FontAwesomeIcon
                                    icon={faCircleCheck}
                                    style={{
                                      marginRight: "3px",
                                      color: "rgb(39, 54, 255)",
                                      marginBottom: "16px",
                                    }}
                                  />
                                  <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                    Accurate Risk Scoring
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
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className=" position-absolute bottom-0  bottom-0 left-0 right-0 z--1 py-5"
        style={{ height: "15%", background: "#002147" }}
      ></div> */}
    </section>
  );
};

export default RAFContent;

{
  /* <div className="col-lg-12">
<div className="position-relative">
  <ul className="position-absolute animate-element parallax-element widget-img-wrap z-2">
    <li className="layer" data-depth="0.04">
      <img
        src="/assets/images/raf-totalizer/widget-3.png"
        alt="widget-img"
        className="img-fluid widget-img-1 position-absolute shadow-lg rounded-custom"
      />
    </li>
    <li className="layer" data-depth="0.02">
      <img
        src="/assets/images/raf-totalizer/widget-4.png"
        alt="widget-img"
        className="img-fluid widget-img-3 position-absolute shadow-lg rounded-custom"
      />
    </li>
  </ul>
  <img
    src="/assets/images/raf-totalizer/dashboard-img.png"
    alt="dashboard-img"
    className="img-fluid position-relative rounded-custom mt-5"
  />
</div>
</div> */
}
