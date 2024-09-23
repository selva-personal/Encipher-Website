"use client";
import React from "react";
import Image from "next/image";
import "./styles.css";
import {
  CheckCircleTwoTone,
  ExclamationCircleTwoTone,
} from "@ant-design/icons";

const FeatureImgContentTwo = () => {
  return (
    <section
      className="feature-section-two  bg-light"
      style={{ padding: "222px 0px 0px 0px" }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-lg-6 col-md-12">
            <div className="section-heading">
              <h4 className="h5 text-primary">Our Benifits</h4>
              <h2>
                How does{" "}
                <span style={{ color: "rgb(255, 57, 81)" }}>Conrad AI</span>{" "}
                functions
              </h2>
              <p>
                Discover how Conrad AI enhances radiology practices by
                automating processes and improving documentation accuracy.
                Perfect for the shift towards value-based care, it brings
                efficiency and precision to diagnostics.
              </p>
              <ul className="list-unstyled mt-5">
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box rounded me-4 firstCardColor1">
                    <span className="fas text-white ">
                      <img
                        src="/assets/images/conrodAI/advanced-data-processing.png"
                        alt="advanced-data-processing"
                      />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Advance Data Processing</h3>
                    <p>
                      Enhancing diagnosis through automation, analysis, and
                      integration of imaging data.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box  rounded me-4 secondCardColor2">
                    <span className="fas text-white">
                      <img
                        src="/assets/images/conrodAI/streamlined-workflow -integration.png"
                        alt="advanced-data-processing"
                      />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Streamlined Workflow Integration</h3>
                    <p>
                      Improving efficiency and patient care through integrated
                      radiology processes.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box  rounded me-4 thirdCardColor3">
                    <span className="fas text-white">
                      <img
                        src="/assets/images/conrodAI/enhanced-diagnostic-support.png"
                        alt="advanced-data-processing"
                      />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Enhanced Diagnostic Support</h3>
                    <p>
                      Improving accuracy and efficiency in diagnosing conditions
                      through advanced imaging.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box  rounded me-4 fourthCardColor4">
                    <span className="fas text-white">
                      <img
                        src="/assets/images/conrodAI/enhanced-performance-monitoring.png"
                        alt="advanced-data-processing"
                        style={{ width: "80%" }}
                      />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Efficient Performance Monitoring</h3>
                    <p>
                      Enhance radiology coding accuracy through efficient
                      performance monitoring and targeted collaboration
                      strategies.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-7">
            <div className="feature-img-wrap position-relative d-flex flex-column align-items-end">
              <ul className="img-overlay-list list-unstyled position-absolute">
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <CheckCircleTwoTone className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Enhances coding accuracy</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <CheckCircleTwoTone className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Improves workflow efficiency</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <CheckCircleTwoTone className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Promotes guideline adherence</h6>
                </li>
              </ul>
              <Image
                width={493}
                height={662}
                src="/assets/images/conrodAI/feature-img3.jpg"
                alt="feature image"
                className="img-fluid rounded-custom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureImgContentTwo;
