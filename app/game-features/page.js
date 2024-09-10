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
            className="row align-items-center "
            style={{ marginBottom: "25px" }}
          >
            <div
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
                    src="assets\images\raf-totalizer\raf_logo.png"
                    alt="noImage"
                    className="about-img2 aniamtion-key-2 "
                    style={{ width: "250px", borderRadius: "20px" }}
                  />
                </div>
              </div>
            </div>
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
                        Data Integration & Aggregation
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Integrate data from multiple sources, such as Electronic
                      Health Records (EHRs), claims data, lab results and other
                      relevant healthcare systems.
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
                        Risk Identification & Stratification
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Utilize algorithms and analytics to identify patients with
                      potential chronic conditions or high-risk medical
                      conditions.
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
                        Risk Identification & Stratification
                      </h1>
                    </div>
                    <p className="font-16 font-outfit lineh-26 color-26 solutionmarging">
                      Utilize algorithms and analytics to identify patients with
                      potential chronic conditions or high-risk medical
                      conditions.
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
                        Coding Accuracy
                      </h1>
                    </div>
                    <p className="font-16 font-nunito lineh-26 color-26 solutionmarging">
                      AI driven capability to assign appropriate codes to
                      patients based on their health status and medical
                      conditions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <img
        loading="lazy"
        src="/assets/images/icons2/halfcircle.png"
        alt="noImage"
        className="elementor-7 aniamtion-key-2"
      /> */}
      </div>
    </section>
  );
}
