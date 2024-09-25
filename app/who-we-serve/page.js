"use client";

import Head from "next/head";
import Script from "next/script";
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
export default function WhoWeServe() {
  const [value, setValue] = useState("one");

  return (
    <>
      <Head>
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
      <div style={{ backgroundColor: "#F5F6FE" }}>
        <div
          className="container"
          style={{ width: "100%", height: "auto", backgroundColor: "#F5F6FE" }}
        >
          <div className="about-2-textarea" style={{ textAlign: "center" }}>
            <h1
              className="font-outfit font-44 weight-600 lineh-52 color-17 whomweservebottom"
              // data-aos="fade-left"
              // data-aos-duration={1000}
              style={{ paddingTop: "50px" }}
            >
              Whom We Serve
            </h1>
          </div>
        </div>
        <div
          className="container serve-mobile-view"
          style={{
            width: "100%",
            height: "auto",
            display: "flex",
            backgroundColor: "#F5F6FE",
            paddingBottom: "30px",
          }}
        >
          <div
            style={{
              width: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div className="about-7textarea">
              <div>
                <button
                  className={`font-ks font-16 weight-700 color lineh-16 shedulebtn3 servethreebutton margin-t32 ${
                    value === "one" ? "active" : ""
                  }`}
                  style={{
                    boxShadow: "0px 0px 9px 4px #888888",
                    background:
                      value === "one"
                        ? "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"
                        : "white",
                    color: value === "one" ? "white" : "black",
                  }}
                  onClick={() => setValue("one")}
                >
                  Health Plan
                </button>
              </div>
              <div data-aos="fade-up" data-aos-duration={1400}>
                
                <button
                  className={`font-ks font-16 weight-700 color lineh-16 shedulebtn3 servethreebutton margin-t32 ${
                    value === "two" ? "active" : ""
                  }`}
                  style={{
                    boxShadow: "0px 0px 9px 4px #888888",
                    background:
                      value === "two"
                        ? "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"
                        : "white",
                    color: value === "two" ? "white" : "black",
                  }}
                  onClick={() => setValue("two")}
                >
                  Provider
                </button>
              </div>
              <div data-aos="fade-up" data-aos-duration={1400}>
                <button
                  className={`font-ks font-16 weight-700 color lineh-16 shedulebtn3 servethreebutton margin-t32 ${
                    value === "three" ? "active" : ""
                  }`}
                  style={{
                    boxShadow: "0px 0px 9px 4px #888888",
                    background:
                      value === "three"
                        ? "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"
                        : "white",
                    color: value === "three" ? "white" : "black",
                  }}
                  onClick={() => setValue("three")}
                >
                  ACO'S
                </button>
              </div>
            </div>
          </div>

          <div style={{ width: "80%" }}>
            {" "}
            {value === "one" && (
              <div
                className="about7-section-area  "
                style={{ paddingTop: "36px", paddingBottom: "15px" }}
              >
                <div className="container">
                  <div className="row align-items-center">
                    <div
                      className="col-lg-6"
                      // data-aos="fade-left"
                      // data-aos-duration={1400}
                    >
                      <div className="about-7textarea">
                        <h2 style={{ marginBottom: "10px" }}>Health plan</h2>
                        <div>
                          <h4
                            className="font-lora font-25 lineh-30 weight-500 color-h7 margin-b20"
                            // data-aos="fade-left"
                            // data-aos-duration={1200}
                            // style={{ textAlign: "justify" }}
                          >
                            Enhance Operational Precision and Efficiency through
                            AI
                          </h4>
                        </div>

                        <p
                          className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24"
                          // style={{ textAlign: "justify" }}
                        >
                          Health plan operations face growing complexity due to
                          diverse performance programs. AI-driven Risk
                          Adjustment, Payment Integrity, and Health Data
                          Management solutions assist in cutting operational
                          overhead while revealing insights from administrative
                          and clinical datasets.
                        </p>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="uncommonlist">
                              <div className="listarea1">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Extract timely, pertinent insights from
                                      healthcare data.
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Enhance performance in value-centric
                                      healthcare.
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                  <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Expedite administrative tasks in medical
                                      facilities.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6"
                      data-aos="zoom-out"
                      data-aos-duration={1000}
                    >
                      <div
                        className="about7-images"
                        style={{ marginTop: "30px", marginBottom: "30px" }}
                      >
                        <img
                          tabIndex="-1"
                          // src="/assets/images/serve/healthplans.png"
                          src="/assets/images/serve/healthplans.webp"
                          alt="noImage"
                          className="about7images"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {value === "two" && (
              <div
                className="about7-section-area  "
                style={{ paddingTop: "15px", paddingBottom: "15px" }}
              >
                <div className="container">
                  <div className="row align-items-center">
                    <div
                      className="col-lg-6"
                      // data-aos="fade-left"
                      // data-aos-duration={1400}
                    >
                      <div className="about-7textarea">
                        <h2 style={{ marginBottom: "10px" }}>Providers</h2>
                        <h4
                          className="font-lora font-25 lineh-30 weight-500 color-h7 margin-b20"
                          // style={{ textAlign: "justify" }}
                          data-aos="fade-left"
                          data-aos-duration={1200}
                        >
                          Streamline Operations and Enhance Care Quality with AI
                        </h4>
                        <p
                          className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24"
                          // style={{ textAlign: "justify" }}
                        >
                          Healthcare providers can utilize technology to enhance
                          documentation, bridge diagnosis discrepancies, and
                          share data with industry collaborators. Encipher
                          Health's AI-driven solutions for Risk Adjustment and
                          Health Data Management empower providers to streamline
                          operations and elevate patient care delivery
                          standards.
                        </p>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="uncommonlist">
                              <div className="listarea1">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Obtain a comprehensive perspective on
                                      patient well-being.
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Minimize administrative burdens and costs.
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Guarantee precise and prompt
                                      reimbursements.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6"
                      data-aos="zoom-out"
                      data-aos-duration={1000}
                    >
                      <div
                        className="about7-images"
                        style={{ marginBottom: "20px", marginTop: "20px" }}
                      >
                        <img
                          loading="lazy"
                          tabIndex="-1"
                          src="/assets/images/serve/providers.png"
                          alt="noImage"
                          className="about7images"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {value === "three" && (
              <div
                className="about7-section-area  "
                style={{ paddingTop: "15px", paddingBottom: "15px" }}
              >
                <div className="container">
                  <div className="row align-items-center">
                    <div
                      className="col-lg-6"
                      // data-aos="fade-left"
                      // data-aos-duration={1400}
                    >
                      <div className="about-7textarea">
                        <h2 style={{ marginBottom: "10px" }}>ACO's</h2>
                        <h4
                          className="font-lora font-25 lineh-30 weight-500 color-h7 margin-b20"
                          // style={{ textAlign: "justify" }}
                          data-aos="fade-left"
                          data-aos-duration={1200}
                        >
                          Optimize Patient Risk Identification Through AI
                        </h4>
                        <p
                          className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24"
                          // style={{ textAlign: "justify" }}
                        >
                          Successful ACOs require efficient risk capture during
                          patient care. Encipher Health's AI-driven prospective
                          risk adjustment solutions enable precise clinical
                          documentation, enhancing clinicians' ability to
                          deliver quality care effectively.
                        </p>
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="uncommonlist">
                              <div className="listarea1">
                                <div style={{ display: "flex" }}>
                                  <div>
                                  <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Minimize administrative costs
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                  <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Enhance risk capture precision
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="listarea2">
                                <div style={{ display: "flex" }}>
                                  <div>
                                    <FontAwesomeIcon
                                      icon={faCircleCheck}
                                      style={{
                                        marginRight: "8px",
                                        color: "rgb(39, 54, 255)",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                                      Enable intelligent care provision for ACO
                                      patients
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div
                        className="about7-images"
                        style={{ marginBottom: "20px", marginTop: "20px" }}
                      >
                        <img
                          data-aos="zoom-out"
                          data-aos-duration={1000}
                          tabIndex="-1"
                          src="/assets/images/serve/acos.png"
                          alt="noImage"
                          className="about7images"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
