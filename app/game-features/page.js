import React from "react";
import "./styles.css";
import Link from "next/link";

export default function GameFeatures() {
  return (
    <section className="ptb-120 position-relative overflow-hidden">
      <div
        className="client2-scetion-area service2-section-areas-first "
        style={{ paddingBottom: "86px" }}
      >
        <div className="container">
          <div
            className="col-lg-12"
            data-aos="fade-center"
            data-aos-duration={800}
          >
            <div
              className="about-2-textarea"
              style={{
                textAlign: "center",
                marginBottom: "70px",
                marginTop: "50px",
              }}
            >
              <h1
                className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                data-aos="fade-left"
                data-aos-duration={1000}
                style={{}}
              >
                Why Choose CodeRoot
              </h1>

              <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">
                {" "}
                Effortlessly manage complex coding environments with CodeRoot.
                Automate code assignments, ensure compliance, and enhance
                efficiency while minimizing errors, leading to improved
                operational performance and better financial outcomes for
                healthcare organizations.
              </p>
            </div>
          </div>
          <div
            className="row align-items-center "
            style={{ marginBottom: "25px" }}
          >
            {/* <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
              <div className="about-author-imges">
                <div className="about1-img">
                  <img
                    src="/assets/images/code-root/coderoot-dashboard.jpg"
                    alt="noImage"
                    className="about-img"
                    style={{ borderRadius: "20px" }}
                  />
                  <img
                    src="/assets/images/cogentai/elementor4.png"
                    alt="noImage"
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
                    src="/assets/images/code-root/coderootlog.png"
                    alt="noImage"
                    className="about-img2 aniamtion-key-2 "
                    style={{
                      width: "250px",
                      borderRadius: "20px",
                      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                    }}
                  />
                </div>
              </div>
            </div> */}
            <div className="col-lg-6">
              <div
                className="animation-3ss"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div
                  className="service3-boxarea1 margin-b30"
                  style={{ marginTop: "20px" }}
                >
                  <div className="service3-icon">
                    <img
                      loading="lazy"
                      width={40}
                      src="/assets/images/management-solution/Data-Integration.png"
                      alt="noImage"
                    />
                  </div>
                  <div className="service3-auhtor3">
                    <div className="color-ni">
                      <h1 className="font-outfit font-24 lineh-30 weight-600 color-ni margin-b">
                        Streamline Code Automation
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Automate code assignments and ensure compliance with
                      current standards.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="animation-3ss"
                data-aos="fade-left"
                data-aos-duration={1200}
              >
                <div className="service3-boxarea1 margin-b30">
                  <div className="service3-icon">
                    <img
                      loading="lazy"
                      width={40}
                      src="/assets/images/management-solution/Risk -dentification.png"
                      alt="noImage"
                    />
                  </div>
                  <div className="service3-auhtor3">
                    <div className="color-ni">
                      <h1 className="font-outfit font-24 lineh-30 weight-600 color-ni margin-b">
                        Optimize Workflow Efficiency
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Enhance workflows, reduce manual effort, and minimize
                      errors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="animation-3ss"
                data-aos="fade-left"
                data-aos-duration={1200}
              >
                <div className="service3-boxarea1 margin-b30">
                  <div className="service3-icon">
                    <img
                      loading="lazy"
                      width={40}
                      src="/assets/images/management-solution/Risk -dentification.png"
                      alt="noImage"
                    />
                  </div>
                  <div className="service3-auhtor3">
                    <div className="color-ni">
                      <h1 className="font-outfit font-24 lineh-30 weight-600 color-ni margin-b">
                        Boost Operational Performance
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Optimize coding accuracy for better reimbursements and
                      improved financial outcomes.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="animatin-3ss"
                data-aos="fade-left"
                data-aos-duration={1400}
              >
                <div className="service3-boxarea1">
                  <div className="service3-icon">
                    <img
                      loading="lazy"
                      width={40}
                      src="/assets/images/management-solution/Coding-Accuracy.png"
                      alt="noImage"
                    />
                  </div>
                  <div className="service3-auhtor3">
                    <div className="color-ni">
                      <h1 className="font-lora font-24 lineh-30 weight-600 color-ni margin-b">
                        Simplify Administrative Tasks
                      </h1>
                    </div>
                    <p className="font-16 font-nunito lineh-26 color-26 solutionmarging">
                      Automate routine tasks to reduce administrative burdens
                      and enhance patient care.
                    </p>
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
