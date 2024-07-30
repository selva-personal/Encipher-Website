"use client";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import { useState } from "react";
export default function Home() {
  const [isActive, setIsActive] = useState({
    status: false,
    key: "",
  });

  const handleClick = (key) => {
    if (isActive.key === key) {
      setIsActive({
        status: false,
      });
    } else {
      setIsActive({
        status: true,
        key,
      });
    }
  };
  return (
    <Layout
      headerStyle={2}
      footerStyle={2}
      breadcrumbTitle="Value Added Services "
    >
      <div>
        <div className="serviceleft-section-area section-padding5">
          <div className="container">
            <div className="row">
              <div className="col-lg-1" />
              <div className="col-lg-10">
                <div className="serviceauthiors-area p-0">
                  <img
                    src="/assets/images/sectionimg/servicedeailsimg1.png"
                    alt="noImage"
                  />

                  <p
                    className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20 "
                    style={{ marginTop: "20px" }}
                  >
                    {/* <a
                      href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
                      style={{ color: "#091693" }}
                    >
                      Multi-Specialty Coding
                    </a>{" "} */}
                    Predictive Risk Analysis utilizes data to forecast future
                    events, aiding in risk mitigation and informed
                    decision-making. Remote Patient Monitoring (RPM) technology
                    allows healthcare providers to remotely monitor patients,
                    improving care and reducing clinic visits. Chronic Care
                    Management (CCM) coordinates care, plans, and manages
                    medications to enhance outcomes for chronic patients.
                  </p>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30">
                    Encipher Health employs Predictive Risk Analysis, RPM, and
                    CCM to optimize healthcare outcomes. Our services include
                    Remote Patient Monitoring, Chronic Care Management,
                    Principle Care Management, and Annual Wellness Visits,
                    ensuring comprehensive and effective healthcare delivery.
                  </p>
                  <div className="border30" />
                  <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                    Integrated Categories for Enhancing Healthcare Operations
                  </h1>
                  <p
                    className="font-ks font-16 lineh-26 weight-500 color-30"
                    style={{ marginBottom: "30px" }}
                  >
                    Leveraging Predictive Risk Analysis, Remote Patient
                    Monitoring (RPM), and Chronic Care Management (CCM)
                    optimizes healthcare operations. Through precise
                    documentation, streamlined coding, and data analysis, it
                    ensures compliance, enhances patient experience, and enables
                    informed decision-making for improved care quality.
                  </p>
                  <div className="row">
                    <div className="col-lg-4">
                      <div className="checkservice-area">
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img
                              src="/assets/images/icons/check1.png"
                              alt="noImage"
                            />
                          </span>
                          Remote Patient Monitoring
                        </p>
                      </div>
                      <div className="checkservice-area">
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img
                              src="/assets/images/icons/check1.png"
                              alt="noImage"
                            />
                          </span>
                          Principle Care Management
                        </p>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="checkservice-area">
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img
                              src="/assets/images/icons/check1.png"
                              alt="noImage"
                            />
                          </span>
                          Chronic Care Management
                        </p>
                      </div>
                      <div className="checkservice-area">
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img
                              src="/assets/images/icons/check1.png"
                              alt="noImage"
                            />
                          </span>
                          Annual Wellness Visit
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border30" />
                  <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">
                    Discovering the Hidden Benefits of Value Added Services
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">
                    Improving Healthcare Through Data for Predictive Risk
                    Analysis forecasts future events, aiding risk mitigation.
                    Remote Patient Monitoring (RPM) improves care remotely,
                    reducing clinic visits. Chronic Careq Management (CCM)
                    enhances chronic patient outcomes.
                  </p>
                  <div
                    className="servicebenefites11-section-area "
                    style={{ paddingTop: "20px" }}
                  >
                    <div className="container">
                      <div className="row align-items-center">
                        <div className="col-lg-12">
                          <div className="immigritation-listarea">
                            <div className="row">
                              <div
                                className="col-lg-6"
                                data-aos="zoom-in"
                                data-aos-duration={800}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        Improved Outcomes of Predictive Risk
                                        Analysis
                                      </div>
                                    </div>
                                  </p>
                                </div>
                              </div>
                              <div
                                className="col-lg-6"
                                data-aos="zoom-in"
                                data-aos-duration={1000}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        Personalized Plans for Chronic Care
                                      </div>
                                    </div>
                                  </p>
                                </div>
                              </div>
                              <div
                                className="col-lg-6"
                                data-aos="zoom-in"
                                data-aos-duration={1200}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        Risk Prevention in Predictive Analysis
                                      </div>
                                    </div>
                                  </p>
                                </div>
                              </div>
                              <div
                                className="col-lg-6"
                                data-aos="zoom-in"
                                data-aos-duration={1400}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        Efficient Resource of Patient Monitoring
                                      </div>
                                    </div>
                                  </p>
                                </div>
                              </div>
                              <div
                                className="col-lg-6"
                                data-aos="zoom-out"
                                data-aos-duration={800}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        Value Analysis of Data-Informed
                                        Decisions
                                      </div>
                                    </div>
                                  </p>
                                </div>
                              </div>
                              <div
                                className="col-lg-6"
                                data-aos="zoom-out"
                                data-aos-duration={1000}
                              >
                                <div className="immigrationarea">
                                  <p className="font-16 font-outfit lineh-16 weight-600 color ts">
                                    <div style={{ display: "flex" }}>
                                      <div>
                                        <span className="ts">
                                          <i className="fa-solid fa-check" />
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                        }}
                                      >
                                        {" "}
                                        Improved Patient Monitoring
                                      </div>
                                    </div>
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
            </div>
          </div>
        </div>
        {/*===== SERVCELEFT END=======*/}
        {/*===== SERVICE STARTS=======*/}
        <div
          className="faq-section-area section-padding5 otherbg"
          style={{ paddingBottom: "86px" }}
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-7 m-auto">
                <div className="faq-textarea margin-b60">
                  <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">
                    Frequently Asked Questions
                  </h1>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div className="accordian-area accourbutton">
                  <div className="accordion accordian4" id="accordionExample">
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="accordion-item borderlefts">
                          <h2
                            className="accordion-header"
                            onClick={() => handleClick(1)}
                          >
                            <button
                              className={
                                isActive.key == 1
                                  ? "accordion-button"
                                  : "accordion-button collapsed"
                              }
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseOne"
                              aria-expanded="true"
                              aria-controls="collapseOne"
                              style={{ lineHeight: "26px" }}
                            >
                              How does Predictive Risk Analysis contribute to
                              risk mitigation in healthcare?
                            </button>
                          </h2>
                          <div
                            id="collapseOne"
                            className={
                              isActive.key == 1
                                ? "accordion-collapse collapse show"
                                : "accordion-collapse collapse"
                            }
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <p className="font-ks font-16 lineh-26 weight-500 color-22 ">
                                Predictive Risk Analysis helps healthcare
                                providers anticipate potential adverse events or
                                complications for patients, allowing for early
                                intervention and preventive measures to reduce
                                risks associated with diseases, treatments, or
                                healthcare processes.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item borderlefts">
                          <h2
                            className="accordion-header"
                            onClick={() => handleClick(2)}
                          >
                            <button
                              className={
                                isActive.key == 2
                                  ? "accordion-button"
                                  : "accordion-button collapsed"
                              }
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseTwo"
                              aria-expanded="false"
                              aria-controls="collapseTwo"
                              style={{ lineHeight: "26px" }}
                            >
                              What role does Remote Patient Monitoring (RPM)
                              technology play in healthcare?
                            </button>
                          </h2>
                          <div
                            id="collapseTwo"
                            className={
                              isActive.key == 2
                                ? "accordion-collapse collapse show"
                                : "accordion-collapse collapse"
                            }
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                                Remote Patient Monitoring technology enables
                                healthcare providers to monitor patients' vital
                                signs, symptoms, and other health data remotely,
                                outside of traditional clinical settings. This
                                allows for continuous monitoring, timely
                                interventions, and personalized care plans,
                                ultimately improving patient outcomes and
                                reducing the need for frequent clinic visits.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item borderlefts">
                          <h2
                            className="accordion-header"
                            onClick={() => handleClick(3)}
                          >
                            <button
                              className={
                                isActive.key == 3
                                  ? "accordion-button"
                                  : "accordion-button collapsed"
                              }
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseThree"
                              aria-expanded="false"
                              aria-controls="collapseThree"
                              style={{ lineHeight: "26px" }}
                            >
                              How does RPM technology benefit patients with
                              chronic conditions?
                            </button>
                          </h2>
                          <div
                            id="collapseThree"
                            className={
                              isActive.key == 3
                                ? "accordion-collapse collapse show"
                                : "accordion-collapse collapse"
                            }
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                                RPM technology empowers patients with chronic
                                conditions to manage their health more
                                effectively by providing real-time feedback and
                                support from healthcare providers. It enables
                                early detection of health issues, facilitates
                                timely adjustments to treatment plans, and
                                promotes proactive self-care, leading to better
                                disease management and improved quality of life.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="accordian-area accourbutton">
                          <div className="accordion accordian4">
                            <div className="accordion-item borderlefts">
                              <h2
                                className="accordion-header"
                                onClick={() => handleClick(5)}
                              >
                                <button
                                  className={
                                    isActive.key == 5
                                      ? "accordion-button"
                                      : "accordion-button collapsed"
                                  }
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#collapseFive"
                                  aria-expanded="true"
                                  aria-controls="collapseFive"
                                  style={{ lineHeight: "26px" }}
                                >
                                  What is Chronic Care Management (CCM), and why
                                  is it important in healthcare?
                                </button>
                              </h2>
                              <div
                                id="collapseFive"
                                className={
                                  isActive.key == 5
                                    ? "accordion-collapse collapse show"
                                    : "accordion-collapse collapse"
                                }
                                data-bs-parent="#accordionExample"
                              >
                                <div className="accordion-body">
                                  <p className="font-ks font-16 lineh-26 weight-500 color-22 ">
                                    Chronic Care Management involves
                                    coordinating care, planning interventions,
                                    and managing medications for patients with
                                    chronic conditions. It is essential because
                                    it helps optimize the management of complex
                                    health conditions, prevent complications,
                                    and improve overall health outcomes for
                                    chronic patients.{" "}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item borderlefts">
                              <h2
                                className="accordion-header"
                                onClick={() => handleClick(6)}
                              >
                                <button
                                  className={
                                    isActive.key == 6
                                      ? "accordion-button"
                                      : "accordion-button collapsed"
                                  }
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#collapseSix"
                                  aria-expanded="false"
                                  aria-controls="collapseSix"
                                  style={{ lineHeight: "26px" }}
                                >
                                  How does Encipher Health utilize Predictive
                                  Risk Analysis, RPM, and CCM for enhanced
                                  healthcare outcomes?
                                </button>
                              </h2>
                              <div
                                id="collapseSix"
                                className={
                                  isActive.key == 6
                                    ? "accordion-collapse collapse show"
                                    : "accordion-collapse collapse"
                                }
                                data-bs-parent="#accordionExample"
                              >
                                <div className="accordion-body">
                                  <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                                    Encipher Health integrates Predictive Risk
                                    Analysis to anticipate patient needs, RPM
                                    technology to remotely monitor patients'
                                    health status, and CCM to coordinate
                                    comprehensive care plans for chronic
                                    patients. This holistic approach enables
                                    proactive management, personalized
                                    interventions, and improved health outcomes.{" "}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item borderlefts">
                              <h2
                                className="accordion-header"
                                onClick={() => handleClick(7)}
                              >
                                <button
                                  className={
                                    isActive.key == 7
                                      ? "accordion-button"
                                      : "accordion-button collapsed"
                                  }
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#collapseSeven"
                                  aria-expanded="false"
                                  aria-controls="collapseSeven"
                                  style={{ lineHeight: "26px" }}
                                >
                                  Which other services or programs does Encipher
                                  Health offer in addition to RPM and CCM?
                                </button>
                              </h2>
                              <div
                                id="collapseSeven"
                                className={
                                  isActive.key == 7
                                    ? "accordion-collapse collapse show"
                                    : "accordion-collapse collapse"
                                }
                                data-bs-parent="#accordionExample"
                              >
                                <div className="accordion-body">
                                  <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                                    In addition to RPM and CCM, Encipher Health
                                    offers Principle Care Management (PCM)
                                    services for comprehensive primary care
                                    coordination and Annual Wellness Visit (AWV)
                                    programs to assess and address preventive
                                    care needs for patients. These services
                                    complement Predictive Risk Analysis, RPM,
                                    and CCM to further enhance healthcare
                                    outcomes and patient satisfaction.{" "}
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
            </div>
          </div>
        </div>

        {/*===== SERVICE ENDS=======*/}
        {/*===== FAQ STARTS=======*/}
        <div className="service2-section-areas section-padding8">
          <div className="container">
            <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
              >
                <div className="service-haeder-text text-center margin-b60">
                  <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20">
                    View More Services
                  </h1>
                </div>
              </div>
            </div>
            <div className="row">
              <div
                className="col-lg-6 col-md-6"
                data-aos="fade-down"
                data-aos-duration={1000}
              >
                <div className="service-after-before">
                  <div className="service2-icon">
                    <img
                      src="/assets/images/services/RiskAdjustment-coding-icon.png"
                      width={40}
                      height={40}
                      alt="noImage"
                    />
                  </div>

                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Risk Adjustment Coding
                  </h1>

                  <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                    Encipher Health provides vital Risk Adjustment Coding and
                    RADV Audit services, ensuring accurate documentation,
                    revenue optimization, and compliance.
                  </p>
                  <Link
                    href="/risk-adjustment-coding"
                    className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
                  >
                    Learn More{" "}
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </Link>
                </div>
              </div>
              <div
                className="col-lg-6 col-md-6"
                data-aos="fade-down"
                data-aos-duration={1200}
              >
                <div className="service-after-before">
                  <div className="service2-icon">
                    <img
                      src="/assets/images/services/multispeciality-coding-icon.png"
                      width={40}
                      height={40}
                      alt="noImage"
                    />
                  </div>

                  <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                    Multi-Specialty Coding
                  </h1>

                  <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                    Encipher Health ensures accurate medical code allocation
                    across specialties like E/M and General Surgery, ensuring
                    compliance.
                  </p>
                  <Link
                    href="/multi-specialty-coding"
                    className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
                  >
                    Learn More{" "}
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="row ">
              <div className="col-3 "></div>
              <div className="col-lg-6 col-md-6">
                <div data-aos="fade-down" data-aos-duration={1400}>
                  <div className="service-after-before">
                    <div className="service2-icon">
                      <img
                        src="/assets/images/services/Revenuecyclemanagement-icon.png"
                        width={40}
                        height={40}
                        alt="noImage"
                      />
                    </div>

                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                      Revenue Cycle Management
                    </h1>

                    <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                      Encipher Health enhances financial performance through
                      Predictive Risk Analysis, CDI implementation, and denial
                      management services.
                    </p>
                    <Link
                      href="/revenue-cycle-management"
                      className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
                    >
                      Learn More{" "}
                      <span>
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-2 "></div>
            </div>
          </div>
        </div>
        {/*===== FAQ END=======*/}
        {/*===== CTA STARST=======*/}

        <Cta3 />
      </div>
    </Layout>
  );
}
