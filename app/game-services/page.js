import React from "react";
import Link from "next/link";
import "./styles.css";

export default function GameServices() {
  return (
    <section
      className="game-services ptb-100 mobileviewhychoose"
      style={{
        backgroundColor: "black",
      }}
    >
      <div className="game-service-bg pt-60 pb-60">
        <div className="container">
          <div className="row  align-items-center justify-content-center d-flex">
            <div className="col-lg-5 col-md-8">
              <div className="section-title mb-5 mb-lg-0">
                <h2 className="text-white mb-4 mt-4">
                  How does CodeRoot functions
                </h2>
                <p className="m-0 text-off-white">
                  CodeRoot leverages advanced AI to automate code assignments,
                  ensuring compliance with current guidelines while providing
                  real-time validation to prevent errors, enhancing overall
                  accuracy and efficiency in coding workflows for healthcare
                  organizations.
                </p>
              </div>
            </div>
            <div className="col-lg-7 col-md-12">
              <div className="game-service-right">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="row ">
                      <div className="col-lg-12 col-md-6">
                        <div
                          className="game-service-wrapper "
                          style={{ marginTop: "24px" }}
                        >
                          <div className="game-service-icon mb-2">
                            <img src="/gs1.png" alt="icon" />
                          </div>
                          <h4 className="h5 text-dark fw-medium m-0 py-3">
                            Enhanced Adjustment Precision
                          </h4>
                          <p className="m-0 text-off-dark">
                            CodeRoot enhances the accuracy of patient health
                            assessments, optimizing reimbursement processes and
                            outcomes in medical coding.
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-6">
                        <div
                          className="game-service-wrapper mb-4"
                          style={{ marginTop: "24px" }}
                        >
                          <div className="game-service-icon mb-2">
                            <img src="/gs2.png" alt="icon" />
                          </div>
                          <h4 className="h5 text-dark fw-medium m-0 py-3">
                            Advanced Coding Automation
                          </h4>
                          <p className="m-0 text-off-dark">
                            CodeRoot's seamless system integration ensures
                            efficient data flow, enhancing accuracy and
                            streamlining the billing process for healthcare
                            providers.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="row ">
                      <div className="col-lg-12 col-md-6">
                        <div
                          className="game-service-wrapper mb-4   game-service-margintop"
                          // style={{ marginTop: "24px" }}
                        >
                          <div className="game-service-icon mb-2">
                            <img src="/gs2.png" alt="icon" />
                          </div>
                          <h4 className="h5 text-dark fw-medium m-0 py-3">
                            Seamless System Integration
                          </h4>
                          <p className="m-0 text-off-dark">
                            CodeRoot's advanced coding automation enhances
                            medical coding efficiency by automating tasks,
                            reducing errors, and accelerating the billing
                            process for healthcare providers.
                          </p>
                        </div>
                      </div>
                      {/* <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4" s>
                          <div className="game-service-icon mb-2">
                            <img src="/gs4.png" alt="icon" />
                          </div>
                          <h4 className="h5 text-dark fw-medium m-0 py-3">
                            Enhanced Data Accuracy
                          </h4>
                          <p className="m-0 text-off-dark">
                            Optimized data accuracy in healthcare ensures
                            precise coding and billing, minimizing errors and
                            improving patient care quality through reliable
                            information, CodeRoot.
                          </p>
                        </div>
                      </div> */}
                      <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4">
                          <div className="game-service-icon mb-2">
                            <img
                              src="/assets/images/code-root/enhanced_coderoot_accuracy.png"
                              alt="icon"
                              className="service-icon-image"
                            />
                          </div>
                          <h4 className="h5 text-dark fw-medium m-0 py-3">
                            Enhanced Data Accuracy
                          </h4>
                          <p className="m-0 text-off-dark">
                            Optimized data accuracy in healthcare ensures
                            precise coding and billing, minimizing errors and
                            improving patient care quality through reliable
                            information, CodeRoot.
                          </p>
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
    </section>
  );
}
