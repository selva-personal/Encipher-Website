import React from "react";
import "./styles.css";
import Link from "next/link";
// import { BsArrowRight } from "react-icons/bs";
// import {
//   HiOutlineCog,
//   HiOutlineDocumentReport,
//   HiOutlineUsers,
// } from "react-icons/hi";
// import { SiSimpleanalytics } from "react-icons/si";
// import { IoGitCompareOutline } from "react-icons/io5";
// import { FaCheckCircle } from "react-icons/fa";
import SectionTitle from "../section-tittle/page";
import { RightCircleOutlined } from "@ant-design/icons";

const ServiceOneRAF = ({ bgDark }) => {
  return (
    <section
      className={`feature-section ptb-120 ${bgDark ? "bg-dark" : "bg-light"}`}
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
                    How does RAF Totalizer functions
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
                className={`shadow-sm highlight-card rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div className="icon-box d-inline-block rounded-circle bg-primary-soft mb-32">
                  <span className="fal">
                    {/* <SiSimpleanalytics className="h4 text-primary" /> */}
                  </span>
                </div>
                <div className="feature-content font-outfit">
                  <p>
                    Risk adjustment calculators are crucial to accurately assess
                    patient risk and optimize healthcare revenue.
                  </p>

                  <h6 className="mt-4 font-outfit">Key Benefits:</h6>
                  <ul className="list-unstyled mb-0 font-outfit">
                    <li className="py-1 font-outfit">
                      <RightCircleOutlined />
                      Improved Reimbursement
                    </li>
                    <li className="py-1">
                      <RightCircleOutlined />
                      Reduced Denials
                    </li>
                    <li className="py-1">
                      <RightCircleOutlined />
                      Enhanced Compliance
                    </li>
                    <li className="py-1">
                      <RightCircleOutlined />
                      Informed Decisions
                    </li>
                    <li className="py-1">
                      <RightCircleOutlined />
                      Streamlined Workflows
                    </li>
                    <li className="py-1">
                      <RightCircleOutlined />
                      Increased Profitability
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className={`feature-card shadow-sm rounded-custom p-5 borderRadiusCard ${
                  bgDark
                    ? "bg-custom-light promo-border-hover border border-2 border-light text-white"
                    : "bg-white"
                }`}
              >
                <div
                  className="icon-box  rounded-circle bg-success-soft mb-32 w-25"
                  style={{ backgroundColor: "rgba(23, 92, 255, .2)" }}
                >
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/data-intergration.png"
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
                <div
                  className="icon-box  rounded-circle bg-success-soft mb-32 w-25"
                  style={{ backgroundColor: "rgba(23, 92, 255, .2)" }}
                >
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/hcc-grouping.png"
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
                <div
                  className="icon-box  rounded-circle bg-success-soft mb-32 w-25"
                  style={{ backgroundColor: "rgba(23, 92, 255, .2)" }}
                >
                  <span className="fal">
                    <img
                      src="/assets/images/raf-totalizer/automated-calculation.png"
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
                <div
                  className="icon-box  rounded-circle bg-success-soft mb-32 w-25"
                  style={{ backgroundColor: "rgba(23, 92, 255, .2)" }}
                >
                  <span className="">
                    <img
                      src="/assets/images/raf-totalizer/reporting-and-analysis.png"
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
