import React from "react";
import "./styles-raf.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { ArrowRightOutlined } from "@ant-design/icons";

const ServiceOneRAF = ({ bgDark, onScrollToContact }) => {
  return (
    <section
      className={`feature-section  ${bgDark ? "bg-dark" : "bg-light"}`}
      style={{ padding: "70px 0px" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-12 justify-content-center">
            <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
                style={{}}
              >
                <div
                  className="case-study-header text-center "
                  style={{ marginBottom: "23px" }}
                >
                  <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                    How does{" "}
                    <span style={{ color: "rgb(255, 57, 81)" }}>
                      RAF Totalizer
                    </span>{" "}
                    functions
                  </h1>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
                style={{}}
              >
                <div
                  className="case-study-header text-center "
                  style={{ marginBottom: "61px" }}
                >
                  <p
                    className="font-outfit  lineh-52 color-17"
                    style={{
                      fontSize: "20px",
                    }}
                  >
                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">
                      {" "}
                      RAF score calculators streamline data integration and
                      automate risk assessments. By categorizing diagnoses into
                      HCCs and generating insightful reports, they enhance
                      resource allocation and ensure regulatory compliance,
                      ultimately improving patient care outcomes.
                    </p>
                  </p>
                </div>
              </div>
            </div>

            <div className="feature-grid">
              <div
                className={`longcardhover shadow-sm highlight-card rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <h3 className="font-ks mb-2">Precise Risk Assessment</h3>
                <div className="feature-content font-outfit">
                  <p>
                    Risk adjustment calculators are crucial to accurately assess
                    patient risk and optimize healthcare revenue.
                  </p>

                  <h3 className="mt-4 font-outfit mb-3">Key Benefits:</h3>
                  <ul className="list-unstyled mb-0 font-outfit mb-3">
                    <li className="py-1 font-outfit">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Improved Reimbursement
                    </li>
                    <li className="py-1">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Reduced Denials
                    </li>
                    <li className="py-1">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Enhanced Compliance
                    </li>
                    <li className="py-1">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Informed Decisions
                    </li>
                    <li className="py-1">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Streamlined Workflows
                    </li>
                    <li className="py-1">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          marginRight: "8px",
                          color: "rgb(39, 54, 255)",
                        }}
                      />
                      Increased Profitability
                    </li>
                  </ul>
                  <p>
                    By leveraging comprehensive data, these tools facilitate
                    informed decision-making, enhance compliance with
                    regulations, and ultimately improve patient outcomes through
                    tailored care strategies.
                  </p>
                  <div
                    className="theme-btn4 margin-t32 d-inline-block margn-left button_full_large"
                    data-aos="fade-up"
                    data-aos-duration={800}
                    onClick={onScrollToContact}
                    style={{ cursor: "pointer" }}
                  >
                    <a href="#scroll-form" style={{ cursor: "pointer" }}>
                      <button
                        className="theme-btn5 font-outfit font-14  weight-700 "
                        style={{ marginRight: "10px" }}
                      >
                        <div className="d-flex">
                          <div>Get Start</div>
                          <div
                            className="button_white_right_arrow"
                            style={{ marginTop: "-4px" }}
                          >
                            <ArrowRightOutlined />
                          </div>
                        </div>
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <div
                className={`feature-card shadow-sm rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div className="icon-box  rounded-circle bg-success-soft mb-32 w-25 firstCardColor zoomDiv">
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/Data-Integration.png"
                      alt="data-intergration"
                      style={{ padding: "15px" }}
                    />
                  </span>
                </div>
                <div className="feature-content">
                  <h3 className="h5 font-outfit">Data Integration</h3>
                  <p className="mb-0 font-outfit">
                    Consolidates clinical, claims, and demographic data from
                    various sources to create a comprehensive patient profile.
                  </p>
                </div>
              </div>
              <div
                className={`feature-card shadow-sm rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div className="icon-box  rounded-circle bg-success-soft mb-32 w-25 secondCardColor zoomDiv">
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/HCC-Grouping.png"
                      alt="data-intergration"
                      style={{ padding: "15px" }}
                    />
                  </span>
                </div>
                <div className="feature-content">
                  <h3 className="h5 font-outfit">HCC Grouping</h3>
                  <p className="mb-0 font-outfit">
                    Categorizes patient diagnoses into related Hierarchical
                    Condition Categories (HCCs) to assess medical status and
                    history.
                  </p>
                </div>
              </div>
              <div
                className={`feature-card shadow-sm rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div className="icon-box  rounded-circle bg-success-soft mb-32 w-25 thirdCardColor zoomDiv">
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/Automated-Calculations.png"
                      alt="data-intergration"
                      style={{ padding: "15px" }}
                    />
                  </span>
                </div>
                <div className="feature-content">
                  <h3 className="h5 font-outfit">Automated Calculations</h3>
                  <p className="mb-0 font-outfit">
                    Performs precise Risk Adjustment Factor (RAF) score
                    computations based on the patient's HCC profile to predict
                    future healthcare costs.
                  </p>
                </div>
              </div>
              <div
                className={`feature-card shadow-sm rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div className="icon-box  rounded-circle bg-success-soft mb-32 w-25 fourthCardColor zoomDiv">
                  <span className="">
                    <img
                      src="/assets/images/raf-totalizer/Report-and-Analysis.png"
                      alt="data-intergration"
                      style={{ padding: "15px" }}
                    />
                  </span>
                </div>
                <div className="feature-content">
                  <h3 className="h5 font-outfit">Report and Analysis</h3>
                  <p className="mb-0 font-outfit">
                    Generates detailed reports and insights on RAF scores, HCC
                    coding accuracy, and revenue optimization opportunities for
                    healthcare organizations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOneRAF;
