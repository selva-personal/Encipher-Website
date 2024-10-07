"use client";
import React, { useState } from "react";
import Image from "next/image";
import SectionTitle from "../section-tittle/page";
import "./styles.css";
import {
  LeftCircleOutlined,
  LeftOutlined,
  RightCircleOutlined,
  RightOutlined,
} from "@ant-design/icons";

const FeatureImgTwo = () => {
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
        className="feature-section two-bg-dark-light "
        style={{ padding: "120px 0" }}
      >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-6 col-md-6">
              <div className="image-wrap mb-5 mb-md-0 mb-lg-0 mb-xl-0">
                <Image
                  width={120}
                  height={100}
                  layout="responsive"
                  src="/assets/images/code-root/Frame123.png"
                  alt="feature img"
                  className="img-fluid shadow rounded-custom"
                  style={{ borderRadius: "20px" }}
                />
              </div>
            </div>
            <div className="col-lg-5 col-md-6">
              <div className="feature-content-wrap">
                {/* <SectionTitle
                  subtitle="Advanced Features"
                  title="How does CodeRoot functions"
                  description="CodeRoot leverages advanced AI to automate code assignments, ensuring compliance with current guidelines while providing real-time validation to prevent errors, enhancing overall accuracy and efficiency in coding workflows for healthcare organizations."
                  centerAlign
                /> */}

                {/* <h4 className="text-primary mb-1">Advanced Features</h4> */}
                <h2 className="mb-3">
                  How does{" "}
                  <span style={{ color: "rgb(255, 57, 81)" }}> CodeRoot</span>{" "}
                  functions
                </h2>
                <p>
                  CodeRoot leverages advanced AI to automate code assignments,
                  ensuring compliance with current guidelines while providing
                  real-time validation to prevent errors, enhancing overall
                  accuracy and efficiency in coding workflows for healthcare
                  organizations.
                </p>

                <div className="d-flex justify-content-end">
                  <div
                    className="borderradius-rounded  me-4 zoom-icon"
                    onClick={handleLeftClick}
                    style={{ background: "#0d6efd", cursor: "pointer" }}
                  >
                    <i className="fas text-white p-2">
                      <LeftOutlined />
                    </i>
                  </div>
                  <div
                    className="borderradius-rounded  me-4 zoom-icon"
                    onClick={handleRightClick}
                    style={{ background: "#0d6efd", cursor: "pointer" }}
                  >
                    <i className="fas text-white p-2">
                      <RightOutlined />
                    </i>
                  </div>
                </div>

                {showFirstList ? (
                  <ul className="list-unstyled mt-3">
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box firstCardColor rounded me-4">
                        <i className="fas p-1  text-white ">
                          <img
                            src="/assets/images/code-root/enhanced-risk-adjustment-bacground.png"
                            alt="icon"
                            style={{ width: "141px" }}
                          />
                        </i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">
                          Enhanced Risk Adjustment Precision
                        </h3>
                        <p>
                          CodeRoot enhances the accuracy of patient health
                          assessments, optimizing reimbursement processes and
                          outcomes in medical coding.
                        </p>
                      </div>
                    </li>
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box secondCardColor rounded me-4">
                        <i className="fas p-1  text-white ">
                          <img
                            src="/assets/images/code-root/advanced-coding-automation-bacground.png"
                            alt="icon"
                            style={{ width: "150px" }}
                          />
                        </i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Advanced Coding Automation</h3>
                        <p>
                          CodeRoot's seamless system integration ensures
                          efficient data flow, enhancing accuracy and
                          streamlining the billing process for healthcare
                          providers.
                        </p>
                      </div>
                    </li>
                  </ul>
                ) : (
                  <ul className="list-unstyled mt-3">
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box thirdCardColor rounded me-4">
                        <i className="fas p-1  text-white ">
                          <img
                            src="/assets/images/code-root/seamless_system_integration-bacground.png"
                            alt="icon"
                            style={{ width: "190px" }}
                          />
                        </i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Seamless System Integration</h3>
                        <p>
                          CodeRoot's advanced coding automation enhances medical
                          coding efficiency by automating tasks, reducing
                          errors, and accelerating the billing process for
                          healthcare providers.
                        </p>
                      </div>
                    </li>
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box fourthCardColor rounded me-4">
                        <i className="fas p-1  text-white ">
                          <img
                            src="/assets/images/code-root/enhanced_coderoot_accuracy-background.png"
                            alt="icon"
                            style={{ width: "170px" }}
                          />
                        </i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Enhanced Data Accuracy</h3>
                        <p>
                          Optimized data accuracy in healthcare ensures precise
                          coding and billing, minimizing errors and improving
                          patient care quality through reliable information,
                          CodeRoot.
                        </p>
                      </div>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeatureImgTwo;
