"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import Head from "next/head";
import Script from "next/script";

export default function Home() {
  const [isActive, setIsActive] = useState({
    status: false,
    key: "",
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);

  const toggleVideo = () => {
    setIsPlaying(true);
    setShouldAutoplay(true);
  };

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
    <>
      <Head>
        <title>
          Explore Our Healthcare Data Integration & Analytics Solutions
        </title>
        <meta
          name="description"
          content="Integrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance."
        />
        <link rel="canonical" href="https://encipherhealth.com/solutions" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-GJHSNQ0VR0" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-GJHSNQ0VR0');
    `}
        </Script>
        <Script type="application/ld+json">
          {`
         "@context": "http://www.schema.org",
         "@type": "WebSite",
         "name": "Encipher Health",
         "alternateName": "Encipher Health Inc.",
          "url": "https://encipherhealth.com/"
         `}
        </Script>
      </Head>

      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Solution Overview"
      >
        <div className="client3-section-area section-padding5  section-padding55 margin-b30">
          <div className="container">
            <div className="row ">
              <div
                className="col-lg-6 align-items-center"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    {" "}
                    Integrated Digital Health Data Acquisition
                  </h1>
                  <p
                    className="font-lora font-16 lineh-26 weight-500 color-30  margin-b30 "
                    style={{ paddingTop: "1rem" }}
                  >
                    Acquire essential data swiftly with adaptable EHR data
                    services, tailored to your organization and healthcare
                    partners' needs for seamless collaboration and efficient
                    operations.
                  </p>
                  <div className="accordian-area">
                    <div
                      className="accordion accordian4 "
                      id="accordionExample"
                    >
                      <div
                        className="accordion-item "
                        data-aos="fade-right"
                        data-aos-duration={800}
                      >
                        <h2
                          className="accordion-header "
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
                          >
                            Data Integration & Aggregation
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero ">
                              Integrate data from multiple sources, such as
                              Electronic Health Records (EHRs), claims data, lab
                              results and other relevant healthcare systems.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1000}
                      >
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
                          >
                            Risk Identification & Stratification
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging  margintopzero">
                              Utilize algorithms and analytics to identify
                              patients with potential chronic conditions or
                              high-risk medical conditions.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1200}
                      >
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
                          >
                            Coding Accuracy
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              AI driven capability to assign appropriate codes
                              to patients based on their health status and
                              medical conditions.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1400}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(4)}
                        >
                          <button
                            className={
                              isActive.key == 4
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Predictive Analytics
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 4
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Support proactive interventions and care
                              management strategies based on{" "}
                              <a
                                href="/sedateai"
                                style={{ marginRight: "3px" }}
                              >
                                risk predictions.
                              </a>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1600}
                      >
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
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Documentation Improvements
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 5
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Facilitate better documentation practices to
                              capture all relevant information for risk
                              adjustment.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1800}
                      >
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
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Compliance & Auditing
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 6
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Features that support compliance with regulatory
                              requirements and guidelines, such as those set by
                              CMS.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={2000}
                      >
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
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Reporting and Analytics
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 7
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Help providers understand their patient
                              population's risk distribution and potential areas
                              for improvement.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="theme-btn4 margin-t32 d-inline-block margn-left"
                        data-aos="fade-up"
                        data-aos-duration={1200}
                      >
                        <Link
                          href="/sedateai"
                          className="theme-btn5 font-outfit font-14  weight-700 "
                        >
                          Learn More{" "}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-6 align-items-start"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div className="client4-img1" style={{ height: "100%" }}>
                  <img
                    src="/assets/images/solutions/Integrated-Digital-Health-Data-Acquisition-solutions.png"
                    alt="noImage"
                    data-aos="zoom-in"
                    data-aos-duration={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="client3-section-area section-padding5 ">
          <div className="container">
            <div
              className="row align-items-center"
              style={{ marginBottom: "86px" }}
            >
              <div
                className="col-lg-6"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div className="client4-img1">
                  <img
                    src="/assets/images/solutions/Risk-Adjustment-solutions.png"
                    alt="noImage"
                    data-aos="zoom-in"
                    data-aos-duration={1200}
                  />
                </div>
              </div>
              <div
                className="col-lg-6"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    Risk Adjustment
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                    <a href="/cogentai" style={{ color: "rgb(39, 54, 255)" }}>
                      Risk Adjustment
                    </a>{" "}
                    programs are entrusted with optimizing value for their
                    organizations while upholding the utmost standards of coding
                    precision.
                  </p>
                  <div className="accordian-area">
                    <div className="accordion accordian4" id="accordionExample">
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={800}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(8)}
                        >
                          <button
                            className={
                              isActive.key == 8
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            HCC Indicator
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className={
                            isActive.key == 8
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Encipher's HCC Indicator is a platform designed
                              for retrospective risk adjustment coding and
                              quality assurance. It utilizes established
                              technology to streamline and enhance comprehensive
                              and accurate operations.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1000}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(9)}
                        >
                          <button
                            className={
                              isActive.key == 9
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                          >
                            HCC Scrutinizer
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className={
                            isActive.key == 9
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Encipher's HCC scrutinizer is a cloud-based
                              platform for risk adjustment auditing,
                              incorporating state-of-the-art AI algorithms to
                              verify source encounter notes related to submitted
                              HCCs. This streamlines and simplifies the entire
                              auditing process.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1200}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(10)}
                        >
                          <button
                            className={
                              isActive.key == 10
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                          >
                            HCC Comprehensive
                          </button>
                        </h2>
                        <div
                          id="collapseThree"
                          className={
                            isActive.key == 10
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              HCC Comprehensive is a platform for risk
                              adjustment coding and auditing that empowers teams
                              to conduct comprehensive chart reviews
                              efficiently.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="theme-btn4 margin-t32 d-inline-block margn-left"
                        data-aos="fade-up"
                        data-aos-duration={1200}
                      >
                        <Link
                          href="/cogentai"
                          className="theme-btn5 font-outfit font-14  weight-700 "
                        >
                          Learn More{" "}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="client3-section-area section-padding5 margin-b30">
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-6"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    Interoperability
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30 ">
                    Obtaining timely access to healthcare data and insights has
                    remained a persistent challenge for both payers and
                    providers.
                  </p>
                  <div className="accordian-area">
                    <div className="accordion accordian4" id="accordionExample">
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={800}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(16)}
                        >
                          <button
                            className={
                              isActive.key == 16
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            Encipher Data Factory
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className={
                            isActive.key == 16
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 solutionmarging margintopzero">
                              Encipher Data Factory is a healthcare data
                              interoperability platform that effectively and
                              securely acquires both structured and unstructured
                              patient data. Additionally, this platform provides
                              Encipher indicator at the point of care,
                              streamlining provider workflows.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-6"
                data-aos="fade-left"
                data-aos-duration={1000}
              >
                <div className="client4-img1">
                  <img
                    src="/assets/images/solutions/Interoperability-solutions.jpg"
                    alt="noImage"
                    data-aos="zoom-in"
                    data-aos-duration={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="service-3-section-area "
          style={{
            paddingBottom: "70px",
            paddingTop: "70px",
            backgroundColor: "rgb(12, 16, 76)",
          }}
        >
          <div className="container">
            {/* <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="service-4-textarea4 text-center margin-b60">
                  <h1 className="font-lora font-48 lineh-56 weight-600 " style={{color:"white"}}>
                    Our Expertise
                  </h1>
                </div>
              </div>
            </div> */}
            <div
              className="row"
              style={{
                alignContent: "center",
                // justifyContent: "space-between",
              }}
            >
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={800}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div className="service-4-textarea4 text-center ">
                  <h1
                    className="font-lora font-31 lineh-56 weight-600 "
                    style={{ color: "white", marginBottom: "30px" }}
                  >
                    Our Expertise
                  </h1>
                </div>
              </div>
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="service4-boxarea5 text-center ">
                  <div className="service5-boxarea5">
                    <div className=" margin-b20">
                      <img
                        width={60}
                        height={60}
                        src="/assets/images/services/ai.png"
                        alt="noImage"
                        // style={{ marginBottom: "4px" }}
                      />
                    </div>
                    <div>
                      <p className="font-lora font-20 lineh-26 weight-600 color-31">
                        AI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={1000}
              >
                <div className="service4-boxarea5 text-center ">
                  <div className="service5-boxarea5">
                    <div className=" margin-b20">
                      <img
                        width={60}
                        height={60}
                        src="/assets/images/services/ocr.png"
                        alt="noImage"
                        // style={{ marginLeft: "8px", marginBottom: "13px" }}
                      />
                    </div>
                    <div>
                      <p className="font-lora font-20 lineh-26 weight-600 color-31">
                        OCR
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={1200}
              >
                <div className="service4-boxarea5 text-center ">
                  <div className="service5-boxarea5">
                    <div className=" margin-b20">
                      <img
                        width={55}
                        height={55}
                        src="/assets/images/services/nlp.png"
                        alt="noImage"
                        // style={{ marginBottom: "8px", marginLeft: "8px" }}
                      />
                    </div>
                    <div>
                      <p className="font-lora font-20 lineh-26 weight-600 color-31">
                        NLP
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={1400}
              >
                <div className="service4-boxarea5 text-center ">
                  <div className="service5-boxarea5">
                    <div className=" margin-b20">
                      <img
                        width={60}
                        height={60}
                        // style={{ marginLeft: "8px", marginBottom: "8px" }}
                        src="/assets/images/services/mldl.png"
                        alt="noImage"
                      />
                    </div>
                    <div>
                      <p className="font-lora font-20 lineh-26 weight-600 color-31">
                        ML/DL
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-2 col-md-6"
                data-aos="fade-up"
                data-aos-duration={1000}
              >
                <div className="service4-boxarea5 text-center">
                  <div className="service5-boxarea5">
                    <div className=" margin-b20">
                      <img
                        width={60}
                        height={60}
                        src="/assets/images/services/kg.png"
                        alt="noImage"
                      />
                    </div>
                    <div>
                      <p className="font-lora font-20 lineh-26 weight-600 color-31">
                        KG
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="client10-section-area ">
          <div className="container">
            <div className="blog-11-section-area  margin-b30">
              <div className="column align-items-center">
                <div
                  className="col-lg-12"
                  data-aos="fade-center"
                  data-aos-duration={800}
                ></div>
              </div>
              <div className="container">
                <div
                  className="row"
                  style={{ marginTop: "42px", marginBottom: "36px" }}
                >
                  <div
                    className="col-lg-12"
                    data-aos="fade-down"
                    data-aos-duration={800}
                    style={{ marginTop: "30px" }}
                  >
                    <div className="case-study-header text-center ">
                      <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                        AI-Enhanced Touchless Transparency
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
                      className="case-study-header text-center margin-b60"
                      style={{ marginBottom: "30px" }}
                    >
                      <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                        Touchless automation, empowered by the latest AI
                        progress, ensures that every step of the process is
                        visible and accountable, thanks to its ability to
                        operate without physical contact and leverage advanced
                        artificial intelligence technologies.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <div className="row align-items-center">
                      <div className="col-lg-12 col-md-12">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div className="containermain">
                              {!isPlaying ? (
                                <>
                                  <img
                                    loading="lazy"
                                    src="/assets/images/video/video-cover-image.png"
                                    alt="Snow"
                                  />
                                  <button className="btn" onClick={toggleVideo}>
                                    <img
                                      loading="lazy"
                                      src="/assets/images/video/buttonPause.png"
                                      alt="noImage"
                                      style={{ height: "60px" }}
                                    ></img>
                                  </button>
                                </>
                              ) : (
                                <div
                                  className="videoposter"
                                  style={{
                                    width: "50%",
                                    height: "50%",
                                    margin: "auto",
                                    boxShadow: "0 3px 10px rgb(0 0 0 / 0.2)",
                                  }}
                                >
                                  <video
                                    id="videoPlayer"
                                    controls
                                    width="100%"
                                    height="100%"
                                    controlsList="nodownload"
                                    autoPlay={shouldAutoplay}
                                    onEnded={() => setShouldAutoplay(false)}
                                  >
                                    <source
                                      src="/assets/images/video/product-explanation-video.mp4"
                                      type="video/mp4"
                                    />
                                  </video>
                                </div>
                              )}
                            </div>

                            <div
                              className="theme-btn4 margin-t32 d-inline-block margn-left"
                              data-aos="fade-up"
                              data-aos-duration={1200}
                              style={{ width: "100%", textAlign: "center" }}
                            >
                              <Link
                                href="/cogentai"
                                className="theme-btn5 font-outfit font-14  weight-700 "
                                style={{ marginRight: "10px" }}
                              >
                                Cogent AI{" "}
                              </Link>
                              <Link
                                href="sedateai"
                                className="theme-btn5 font-outfit font-14  weight-700 "
                              >
                                Sedate AI{" "}
                              </Link>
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

        <div>
          <Cta3 />
        </div>
      </Layout>
    </>
  );
}

{
  /* <meta
property="og:title"
content="Explore Our Healthcare Data Integration & Analytics Solutions"
/>
<meta
property="og:description"
content="Integrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance."
/>
<meta
property="og:url"
content="https://encipherhealth.com/solutions"
/> */
}
