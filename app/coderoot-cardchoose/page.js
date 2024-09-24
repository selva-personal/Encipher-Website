import React from "react";
import Link from "next/link";
import "./styles.css";
import { ArrowRightOutlined } from "@ant-design/icons";

export default function DigiSerives() {
  return (
    <section
      className="digi-services pb-60"
      style={{ background: "rgb(244, 248, 255)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="text-center mb-5">
              <div className="mb-3 mt-3">
                <span className="span-arrow ">Automated Coding Mangement</span>
              </div>
              <h2 className="mb-3">
                Why Choose <span style={{ color: "#ff3951" }}>CodeRoot</span>{" "}
              </h2>
              <p>
                Effortlessly manage complex coding environments with CodeRoot.
                Automate code assignments, ensure compliance, and enhance
                efficiency while minimizing errors, leading to improved
                operational performance and better financial outcomes for
                healthcare organizations.
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div
              className="digi-service-single mb-4 mb-xl-0 firstCardColor"
              style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
            >
              <div
                className="mb-4  firstCardColor d-flex justify-content-center align-items-center"
                style={{
                  borderRadius: "10px",
                  width: "70px",
                  height: "70px",
                }}
              >
                <img
                  loading="lazy"
                  width={40}
                  src="/assets/images/code-root/Advanced-Coding-Automation.png"
                  alt="noImage"
                />
              </div>
              <h3 className="h5">Advanced Coding Automation</h3>
              <p>
                Automate code assignments and ensure compliance with current
                standards.
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div
              className="digi-service-single mb-4 mb-xl-0 secondCardColor  "
              style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
            >
              <div
                className="mb-4  secondCardColor d-flex justify-content-center align-items-center"
                style={{
                  borderRadius: "10px",
                  width: "70px",
                  height: "70px",
                }}
              >
                <img
                  loading="lazy"
                  width={40}
                  src="/assets/images/code-root/Improve-Operational-Performance-white.png"
                  alt="noImage"
                />
              </div>
              <h3 className="h5">Improve Operational Performance</h3>
              <p className="">
                Enhance coding accuracy for improved reimbursements and
                financial outcomes.
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div
              className="digi-service-single mb-4 mb-xl-0 thirdCardColor"
              style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
            >
              <div
                className="mb-4  thirdCardColor d-flex justify-content-center align-items-center"
                style={{
                  borderRadius: "10px",
                  width: "70px",
                  height: "70px",
                }}
              >
                <img
                  loading="lazy"
                  width={40}
                  src="/assets/images/code-root/optimized-coding-automation-white.png"
                  alt="noImage"
                />
              </div>
              <h3 className="h5">Optimize Workflow Efficiency</h3>
              <p>
                Improve workflows, decrease manual effort, and significantly
                reduce potential errors.
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div
              className="digi-service-single mb-4 mb-xl-0 fourthCardColor"
              style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
            >
              <div
                className="mb-4  fourthCardColor d-flex justify-content-center align-items-center"
                style={{
                  borderRadius: "10px",
                  width: "70px",
                  height: "70px",
                }}
              >
                <img
                  loading="lazy"
                  width={40}
                  src="/assets/images/code-root/Simplify-Administrative-Tasks.png"
                  alt="noImage"
                />
              </div>
              <h3 className="h5">Simplify Administrative Tasks</h3>
              <p>
                Automate tasks to reduce administrative burdens and enhance
                patient care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
