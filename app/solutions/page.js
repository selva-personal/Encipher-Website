"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import { PlayCircleOutlined } from "@ant-design/icons";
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
      
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload"> 
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      <link rel="canonical" href="https://encipherhealth.com/solutions"></link>
      <title>Explore Our Healthcare Data Integration & Analytics Solutions
</title>
      <meta property="og:title" content="Explore Our Healthcare Data Integration & Analytics Solutions
"></meta>
        <meta property="og:description" content="Integrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance."/>
        <meta property="og:url" content="https://encipherhealth.com/solutions"></meta>
      </Head>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          // gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      <link rel="canonical" href="https://encipherhealth.com/solutions"></link>
      <title>Explore Our Healthcare Data Integration & Analytics Solutions
</title>
      <meta property="og:title" content="Explore Our Healthcare Data Integration & Analytics Solutions
"></meta>
        <meta property="og:description" content="Integrate data from various healthcare systems, ensure coding accuracy with AI, and utilize predictive analytics for proactive interventions and compliance."/>
        <meta property="og:url" content="https://encipherhealth.com/solutions"></meta>
    <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Solution Overview">
      <div className="client3-section-area section-padding5  section-padding55 margin-b30">
        <div className="container">
          <div className="row ">
            <div
              className="col-lg-6 align-items-center"
              data-aos="fade-right"
              data-aos-duration={800}
            >
              <div className="client3-section-textarea">
                {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">How
                                    it works</span> */}
                <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                  {" "}
                  Integrated Digital Health Data Acquisition
                </h1>
                <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                  Acquire essential data swiftly with adaptable EHR data
                  services, tailored to your organization and healthcare
                  partners' needs for seamless collaboration and efficient
                  operations.
                </p>
                <div className="accordian-area">
                  <div className="accordion accordian4 " id="accordionExample">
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            AI driven capability to assign appropriate codes to
                            patients based on their health status and medical
                            conditions.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Support proactive interventions and care management
                            strategies based on risk predictions.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Facilitate better documentation practices to capture
                            all relevant information for risk adjustment.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Features that support compliance with regulatory
                            requirements and guidelines ,such as those set by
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Help providers understand their patient population's
                            risk distribution and potential areas for
                            improvement.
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
                        href="/sedateAI"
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
                  src="/assets/images/sectionImage1/asian-microbiologists-wrapped-up-discussion 1.png"
                  alt=""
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
                  src="/assets/images/sectionImage1/biotechnology-specialist-laboratory-conducting-experiments 2.png"
                  alt=""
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
                {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">
                    How it works
                  </span> */}
                <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                  Risk Adjustment
                </h1>
                <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                  Risk adjustment programs are entrusted with optimizing value
                  for their organizations while upholding the utmost standards
                  of coding precision.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Encipher's HCC Indicator is a platform designed for
                            retrospective risk adjustment coding and quality
                            assurance. It utilizes established technology to
                            streamline and enhance comprehensive and accurate
                            operations.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            Encipher's HCC scrutinizer is a cloud-based platform
                            for risk adjustment auditing, incorporating
                            state-of-the-art AI algorithms to verify source
                            encounter notes related to submitted HCCs. This
                            streamlines and simplifies the entire auditing
                            process.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            HCC Comprehensive is a platform for risk adjustment
                            coding and auditing that empowers teams to conduct
                            comprehensive chart reviews efficiently.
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
                        href="/cogentAI"
                        className="theme-btn5 font-outfit font-14  weight-700 "
                      >
                        Learn More{" "}
                      </Link>
                    </div>
                    {/* <div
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
                            Strategy Development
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Once the tailored solutions are presented, we will
                              work to collaboratively with you to develop a
                              strategic plan .
                            </p>
                          </div>
                        </div>
                      </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="client3-section-area section-padding5 margin-b30">
          <div className="container">
            <div className="row align-items-center">
              <div
                className="col-lg-6"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">
                    How it works
                  </span>
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    Clinical Guidance
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                    Due to restricted staffing and manual procedures, healthcare
                    organizations frequently require assistance in efficiently
                    sifting through unstructured and structured health data.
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
                          onClick={() => handleClick(13)}
                        >
                          <button
                            className={
                              isActive.key == 13
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            Enciphercare Insights
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className={
                            isActive.key == 13
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Enciphercare Apperception is an analytics solution
                              designed to assist health plans and providers in
                              identifying critical patient health insights. Our
                              technology uncovers actionable data while also
                              assessing the performance impact of your program.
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
                          onClick={() => handleClick(14)}
                        >
                          <button
                            className={
                              isActive.key == 14
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                          >
                            Enciphercare Pre-Visit
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className={
                            isActive.key == 14
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Enciphercare Pre-arrival is a workflow solution
                              that provides a comprehensive view of a patient's
                              medical record and identifies risk-adjustable
                              health conditions. These actionable insights are
                              integrated into clinical workflows prior to a
                              patient encounter.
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
                          onClick={() => handleClick(15)}
                        >
                          <button
                            className={
                              isActive.key == 15
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                          >
                            Enciphercare Post-Visit
                          </button>
                        </h2>
                        <div
                          id="collapseThree"
                          className={
                            isActive.key == 15
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Enciphercare Post-arrival is an EHR-integrated
                              solution that enhances the concurrent workflow by
                              identifying high-confidence diagnoses for
                              acceptance, ensuring comprehensive diagnosis
                              capture and accurate documentation before claims
                              submission.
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
                            Strategy Development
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Once the tailored solutions are presented, we will
                              work to collaboratively with you to develop a
                              strategic plan .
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
                    src="/assets/images/sectionImage1/colleagues-working-together-using-laptop-documents-talking.jpg"
                    alt=""
                    data-aos="zoom-in"
                    data-aos-duration={1200}
                  />
                </div>
              </div>
            </div>
          </div>
        </div> */}
      <div className="client3-section-area section-padding5 margin-b30">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="fade-right"
              data-aos-duration={800}
            >
              <div className="client3-section-textarea">
                {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">
                    How it works
                  </span> */}
                <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                  Interoperability
                </h1>
                <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                  Obtaining timely access to healthcare data and insights has
                  remained a persistent challenge for both payers and providers.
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
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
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
                    {/* <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1000}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(17)}
                        >
                          <button
                            className={
                              isActive.key == 17
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                          >
                            Encipher Deep Dive
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className={
                            isActive.key == 17
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Encipher Plotting zone is a health data management
                              solution that empowers healthcare organizations to
                              centralize their charts and leverage Encipher's
                              advanced analytics. This facilitates streamlined
                              processes and generates actionable insights within
                              value-based care programs.
                            </p>
                          </div>
                        </div>
                      </div> */}
                    {/* <div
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
                            Fighting for Workers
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
                              Once the tailored solutions are presented, we will
                              work to collaboratively with you to develop a
                              strategic plan .
                            </p>
                          </div>
                        </div>
                      </div> */}
                    {/* <div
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
                            Strategy Development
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
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Once the tailored solutions are presented, we will
                              work to collaboratively with you to develop a
                              strategic plan .
                            </p>
                          </div>
                        </div>
                      </div> */}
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
                  src="/assets/images/sectionImage1/consulting-with-lawyer.jpg"
                  alt=""
                  data-aos="zoom-in"
                  data-aos-duration={1200}
                />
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
                      Touchless automation, empowered by the latest AI progress,
                      ensures that every step of the process is visible and
                      accountable, thanks to its ability to operate without
                      physical contact and leverage advanced artificial
                      intelligence technologies.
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
            src="/assets/images/video/postervideo.jpeg"
            alt="Snow"
          />
          <button className="btn" onClick={toggleVideo}>
            <PlayCircleOutlined />
          </button>
        </>
      ) : (
        <div className="videoposter" style={{ width: "50%", height: "50%", margin: "auto", boxShadow: "0 3px 10px rgb(0 0 0 / 0.2)" }}>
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
              src="/assets/images/video/EncipherHealthvideo.mp4"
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
                              href="/cogentAI"
                              className="theme-btn5 font-outfit font-14  weight-700 "
                              style={{ marginRight: "10px" }}
                            >
                              CogentAI{" "}
                            </Link>
                            <Link
                              href="sedateAI"
                              className="theme-btn5 font-outfit font-14  weight-700 "
                            >
                              SedateAI{" "}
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
        {/* <div className="casestudy-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img1.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Problem Statement</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img2.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Business Strategy</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img3.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Solutions Development</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img4.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Problem Statement</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img5.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Business Strategy</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img9.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Solutions Development</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img6.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Problem Statement</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img7.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Business Strategy</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="single-portfolio singlecase">
                                        <div className="portfolio-images singleportfolio">
                                            <img src="/assets/images/sectionimg/case-img8.png" alt="" />
                                        </div>
                                        <div className="portfolio-textarea">
                                            <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14"><Link href="/casemiddle" className="color-17">Solutions Development</Link></h1>
                                            <p className="font-outfit weight-400 color-17 lineh-26 font-16">The landing page should clearly
                                                to the tax communicate the unique value and benefits. </p>
                                            <div className="portfolio-visible-textarea margin-t">
                                                <p className="font-outfit weight-400 color-17 lineh-26 font-16">Discuss how the consultant
                                                    worked with the client to implement the proposed solution. To this may involve
                                                    outlining the steps taken.</p>
                                                <Link href="/casemiddle" className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more">LEARN
                                                    MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-12 text-center">
                                    <nav aria-label="Page navigation example">
                                        <ul className="pagination">
                                            <li className="page-item">
                                                <Link className="page-link" href="#" aria-label="Previous">
                                                    <span aria-hidden="true">«</span>
                                                </Link>
                                            </li>
                                            <li className="page-item pagecolor"><Link className="page-link" href="#">1</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#">2</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#">3</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#">...</Link></li>
                                            <li className="page-item"><Link className="page-link" href="#">12</Link></li>
                                            <li className="page-item">
                                                <Link className="page-link" href="#" aria-label="Next">
                                                    <span aria-hidden="true">»</span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div> */}
        {/*===== CASE STUDY END=======*/}
        {/*===== CTA STARST=======*/}
        {/* <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Get expert Law
                                            advice on criminal strategies</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">We believe that informed clients make
                                            better Law decisions. As part of our service, we'll provide educational resources and
                                            workshops to help.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact1" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Get Law Advice
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact2" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div> */}
      </div>
    </Layout>
    </>
  );
}
