import Cta3 from "@/components/sections/Cta3";

import Tables1 from "../table/page";
import Tables2 from "../table2/page";
import { InfoCircleOutlined } from "@ant-design/icons";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";
import Link from "next/link";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/casestudy" />
        <title>Case Study Precision Coding Challenge</title>
        <meta
          name="description"
          content="Discover how Encipher Health's automated coding solution transformed a healthcare provider's manual coding challenges, leading to accurate RAF scores and revenue optimization."
        />
        <meta
          property="og:title"
          content="Case Study Precision Coding Challenge"
        />
        <meta
          property="og:description"
          content="Discover how Encipher Health's automated coding solution transformed a healthcare provider's manual coding challenges, leading to accurate RAF scores and revenue optimization."
        />
        <meta
          property="og:url"
          content="https://encipherhealth.com/casestudy"
        />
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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Case Study">
        <div>
          <div className="blogleft-section-area section-padding5">
            <div className="container">
              <div className="row">
                <div className="col-lg-1" />
                <div className="col-lg-10">
                  <div className="blogleftinner3-area p-0">
                    <img
                      loading="lazy"
                      src="/assets/images/caseStudy/casestudy.png"
                      alt="noImage"
                      className="w-100 innerimg"
                      style={{ marginBottom: "20px" }}
                    />

                    <h1
                      className="font-ks fotn-10 weight-600 lineh-40 color-30 "
                      style={{
                        color: "black",
                        fontSize: "30px",
                        marginBottom: "32px",
                      }}
                    >
                      Precision Coding Challenge - EHR Manual Input and Revenue
                      Optimization
                    </h1>

                    <div className="container margin-b30 ">
                      <div className="row">
                        <div
                          className="col-lg-3 col-md-6"
                          // data-aos="zoom-in"
                          // data-aos-duration={800}
                        >
                          <div className="countre22-boxarea text-center">
                            <div className="counter-box">
                              <h1 className="font-outfit font-20 lineh-52 color-17 weight-400 counterCenter1 ">
                                <img
                                  loading="lazy"
                                  src="/assets/images/caseStudy/Customer.jpeg"
                                  alt="noImage"
                                  style={{ marginRight: "10px" }}
                                />{" "}
                                Customer
                              </h1>
                              <p className="font-outfit font-16 lineh-16 color-15 weight-400 counterCenter ">
                                US Healthcare Providers<br></br> & Medical
                                Coders
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-3 col-md-6"
                          // data-aos="zoom-in"
                          // data-aos-duration={1000}
                        >
                          <div className="countre22-boxarea text-center">
                            <div className="counter-box">
                              <h1
                                className="font-outfit font-20 lineh-52 color-17 weight-400"
                                style={{ textAlign: "left" }}
                              >
                                <img
                                  loading="lazy"
                                  src="/assets/images/caseStudy/company.jpeg"
                                  alt="noImage"
                                  style={{ marginRight: "10px" }}
                                />{" "}
                                Company
                              </h1>
                              <p
                                className="font-outfit font-16 lineh-16 color-15 weight-400 "
                                style={{ textAlign: "left" }}
                              >
                                Encipher Health
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-3 col-md-6"
                          // data-aos="zoom-in"
                          // data-aos-duration={1200}
                        >
                          <div className="countre22-boxarea Industry-boxarea text-center">
                            <div className="counter-box">
                              <h1
                                className="font-outfit font-20 lineh-52 color-17 weight-400"
                                style={{ textAlign: "left" }}
                              >
                                <img
                                  loading="lazy"
                                  src="/assets/images/caseStudy/Industry.jpeg"
                                  alt="noImage"
                                  style={{ marginRight: "10px" }}
                                />{" "}
                                Industry
                              </h1>
                              <p
                                className="font-outfit font-16 lineh-16 color-15 weight-400 "
                                style={{ textAlign: "left" }}
                              >
                                Healthcare
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-3 col-md-6"
                          // data-aos="zoom-in"
                          // data-aos-duration={1400}
                        >
                          <div className="countre22-boxarea Author-boxarea text-center">
                            <div className="counter-box">
                              <h1
                                className="font-outfit font-20 lineh-52 color-17 weight-400"
                                style={{ textAlign: "left" }}
                              >
                                <img
                                  loading="lazy"
                                  src="/assets/images/caseStudy/Author.jpeg"
                                  alt="noImage"
                                  style={{ marginRight: "10px" }}
                                />{" "}
                                Author
                              </h1>
                              <p
                                className="font-outfit font-16 lineh-16 color-15 weight-400 "
                                style={{ textAlign: "left" }}
                              >
                                Santhosh
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about7-section-area  margin-b30">
                      <div className="container">
                        <div className="row align-items-start">
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                          >
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Challenges
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                A healthcare provider faced challenges in manual
                                coding within Electr onic Health Record (EHR)
                                clinical notes, leading to inaccurate Risk
                                Adjustment Factor (RAF) scores. This hindered
                                revenue optimization and precise patient risk
                                assessments.
                              </p>
                            </div>
                          </div>
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                          >
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Title
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-20  ">
                                Manual Coding Inaccuracy and Revenue
                                Optimization
                              </p>
                              <h3
                                className="font-lora font-20  lineh-42 weight-500 color-h7 "
                                style={{ color: "black" }}
                              >
                                Inaccurate Risk Adjustment Factor
                              </h3>
                              <h4
                                className="font-outfit font-20  lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Calculated RAF Score:
                              </h4>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 margin-b20 "
                                style={{ color: "red" }}
                              >
                                0.427
                              </p>
                              <h4
                                className="font-outfit  font-20 lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Annual Revenue:
                              </h4>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 "
                                style={{ color: "red" }}
                              >
                                $2305.8
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h2
                      className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20"
                      style={{ color: "black" }}
                    >
                      Former circumstances:
                    </h2>
                    <div style={{ marginBottom: "20px" }}>
                      <Tables1 />
                    </div>
                    <div
                      className="about7-section-area  "
                      style={{ marginBottom: "30px" }}
                    >
                      <div className="container  ">
                        <div className="row align-items-start">
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                          >
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Solutions
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                An automated coding solution was deployed to
                                improve accuracy and streamline the coding
                                process.
                              </p>
                            </div>
                          </div>
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                          >
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 "
                                data-aos="fade-left"
                                // data-aos-duration={1200}
                                // style={{ color: "black" }}
                                style={{ color: "black" }}
                              >
                                Title
                              </h2>

                              <p className="font-ks font-16 weight-500 color-hp lineh-26 ">
                                Automated{" "}
                                <a
                                  href="/sedateai"
                                  style={{ color: "#091693" }}
                                >
                                  Coding Accuracy
                                </a>{" "}
                                Implementation
                              </p>
                              <h3
                                className="font-lora font-20  lineh-42 weight-500 color-h7 "
                                style={{ color: "black" }}
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                              >
                                Accurate Risk Adjustment Factor
                              </h3>
                              <h4
                                className="font-lora font-20  lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Calculated RAF Score:
                              </h4>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 margin-b20"
                                style={{ color: "green" }}
                              >
                                1.776
                              </p>
                              <h4
                                className="font-lora font-20   lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Annual Revenue:
                              </h4>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 "
                                style={{ color: "green" }}
                              >
                                $13186.56
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h2
                      className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20 "
                      style={{ color: "black" }}
                    >
                      Present circumstances: Introducing COGENT AI
                    </h2>

                    <div style={{ marginBottom: "30px" }}>
                      <Tables2 />
                    </div>
                    <div
                      className="about2-section-area "
                      style={{ marginBottom: "30px" }}
                    >
                      <div className="container">
                        <div className="column align-items-center">
                          <div
                            className="col-lg-12"
                            // data-aos="fade-center"
                            // data-aos-duration={800}
                          >
                            <div
                              className="about-2-textarea"
                              style={{ textAlign: "left" }}
                            >
                              <div
                                className="pera-background12"
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ borderLeft: "10px solid #2736FF" }}
                              >
                                <div
                                  className="font-ks fotn-16 weight-500 lineh-26 color-17 "
                                  style={{ display: "flex" }}
                                >
                                  <div style={{ marginRight: "5px" }}>
                                    {" "}
                                    <span>
                                      <InfoCircleOutlined />
                                    </span>
                                  </div>
                                  <div
                                    className="hoverparagraph"
                                    style={{ fontSize: "14px" }}
                                  >
                                    {" "}
                                    The data in the table above illustrates the
                                    HCC weight, as well as the RAF, which was
                                    determined using guidelines derived from
                                    <b> 67% of V24</b> and <b>33% of V28</b>.
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* <div
                      className="about7-section-area "
                      style={{ marginBottom: "30px" }}
                    >
                      <div className="container">
                        <div className="row align-items-start">
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                            style={{ marginBottom: "20px" }}
                          >
                            <div
                              style={{
                                border: "1px solid #04306F",
                                borderRadius: "15px",
                                backgroundColor: "#04306F",
                              }}
                            >
                              <h3
                                className="font-ks fotn-10 weight-500 lineh-26 color-30   "
                                style={{
                                  color: "white",
                                  marginTop: "10px",
                                  marginBottom: "10px",
                                  textAlign: "center",
                                }}
                              >
                                Net Impact
                              </h3>

                              <ul
                                className="font-outfit font-16  color-15 margin-b20 "
                                style={{
                                  marginLeft: "30px",
                                  color: "white",
                                  lineHeight: "2",
                                }}
                              >
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Real-Time Risk Adjustment
                                </li>
                                <li
                                  className="font-outfit font-16  "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Accurate ICD-10/HCC Mapping
                                </li>
                                <li
                                  className="font-outfit font-16  "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  M.E.A.T Compliance
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Coder Assist
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  3X+ Increase in Coder Productivity
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Provider Revenue Impact
                                </li>
                                <li
                                  className="font-outfit font-16  "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Elimination of Provider Abrasion
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Less than 10 Minutes per Member per Year to
                                  Close Gaps in EHR
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Agnostic In-App Concurrent to Patient
                                  Encounter
                                </li>
                                <li
                                  className="font-outfit font-16  "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                  }}
                                >
                                  Net{" "}
                                  <a
                                    href="/cogentai"
                                    style={{ color: "#6bbdcb" }}
                                  >
                                    {" "}
                                    Risk Adjustment Factor{" "}
                                  </a>
                                  ~$10K per Patient
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div
                            className="col-lg-6"
                            // data-aos="fade-left"
                            // data-aos-duration={1400}
                          >
                            <div
                              style={{
                                border: "1px solid #04306F",
                                borderRadius: "15px",
                                backgroundColor: "#04306F",
                                height: "421px",
                              }}
                            >
                              <h3
                                className="font-ks fotn-10 weight-500 lineh-26 color-30   "
                                style={{
                                  color: "white",
                                  marginTop: "10px",
                                  marginBottom: "10px",
                                  textAlign: "center",
                                }}
                              >
                                Key Benefits
                              </h3>

                              <ul
                                className="font-outfit font-16   margin-b20 "
                                style={{ marginLeft: "30px" }}
                              >
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                    marginBottom: "10px",
                                  }}
                                >
                                  Precision in Diagnostic Coding: Automated
                                  coding ensures accurate ICD-10 code mapping,
                                  enhancing RAF score accuracy.
                                </li>
                                <li
                                  className="font-outfit font-16  "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                    marginBottom: "10px",
                                  }}
                                >
                                  Efficiency Gains: Significant reduction in
                                  manual coding time and effort, improving
                                  operational efficiency.
                                </li>
                                <li
                                  className="font-outfit font-16   "
                                  style={{
                                    listStyleType: "disc",
                                    color: "white",
                                    marginBottom: "10px",
                                  }}
                                >
                                  Revenue Optimization: Accurate RAF scores lead
                                  to improved revenue generation.
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div> */}

                    <div className="container" style={{ marginBottom: "30px" }}>
                      {/* <div className="service-haeder-text text-center margin-b40">
                        <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                          Key Benefits
                        </h1>
                      </div> */}
                      <h2
                        className="font-lora  lineh-42 weight-500 color-h7 margin-b20"
                        // data-aos="fade-left"
                        // data-aos-duration={1200}
                        style={{ color: "black" }}
                      >
                        Key Benefits
                      </h2>
                      <div
                        className="row"
                        style={{ display: "flex", justifyContent: "center" }}
                      >
                        <div
                          className="col-lg-4 col-md-8"
                          // data-aos="fade-down"
                          // data-aos-duration={1000}
                        >
                          <div
                            className="service-after-before"
                            // style={{ boxShadow: "0px 0px 16px 0px #888888" }}
                          >
                            <div className="service2-icon">
                              <img
                                loading="lazy"
                                // src="/assets/images/al-driven/cogentai-logo.png"
                                src="/assets/images/caseStudy/Precise-Diagnostic-Code.png"
                                alt="noImage"
                                style={{ width: "55%" }}
                              />
                            </div>
                            <div>
                              <h2 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                                Precise Diagnostic Code
                              </h2>
                            </div>
                            <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                              Automated coding ensures accurate ICD-10 code
                              mapping, enhancing RAF score accuracy.
                            </p>
                          </div>
                        </div>
                        <div
                          className="col-lg-4 col-md-8"
                          // data-aos="fade-down"
                          // data-aos-duration={1200}
                        >
                          <div
                            className="service-after-before"
                            // style={{ boxShadow: "0px 0px 16px 0px #888888" }}
                          >
                            <div className="service2-icon">
                              <img
                                loading="lazy"
                                style={{ width: "60%" }}
                                // src="/assets/images/al-driven/Sedateai-logo.png"
                                src="/assets/images/caseStudy/Efficiency-Gains.png"
                                alt="noImage"
                              />
                            </div>
                            <div>
                              <h2 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                                Efficiency Gains
                              </h2>
                            </div>
                            <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                              Significant reduction in manual coding time and
                              effort, improving operational efficiency.
                            </p>
                          </div>
                        </div>
                        <div
                          className="col-lg-4 col-md-8"
                          // data-aos="fade-down"
                          // data-aos-duration={1200}
                        >
                          <div
                            className="service-after-before"
                            // style={{ boxShadow: "0px 0px 16px 0px #888888" }}
                          >
                            <div className="service2-icon">
                              <img
                                loading="lazy"
                                style={{ width: "55%" }}
                                // src="/assets/images/al-driven/Sedateai-logo.png"
                                src="/assets/images/caseStudy/Revenue-Optimization.png"
                                alt="noImage"
                              />
                            </div>
                            <div>
                              <h2 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                                Revenue Optimization
                              </h2>
                            </div>
                            <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                              Accurate RAF scores result in enhanced revenue
                              generation and improved financial outcomes.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="container">
                      <div
                        className="row"
                        // style={{ display: "flex", justifyContent: "start" }}
                      >
                        <h2
                          className="font-lora  lineh-42 weight-500 color-h7 margin-b20"
                          // data-aos="fade-left"
                          // data-aos-duration={1200}
                          style={{ color: "black" }}
                        >
                          Net Impact
                        </h2>
                        <div
                          className="col-lg-6"
                          // data-aos="fade-down"
                          // data-aos-duration={800}
                        >
                          <div className="features9 ">
                            <ul>
                              <li className="font-ks font-16 lineh-16 weigth-600 color-h9 margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="font-ks font-16 lineh-16 weigth-500 color-h9 solutionmarging">
                                  Real-Time Risk Adjustment
                                </p>
                              </li>
                              <li className="margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  Accurate ICD-10/HCC Mapping
                                </p>
                              </li>
                              <li className="margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  M.E.A.T Compliance
                                </p>
                              </li>
                              <li className="margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">Coder Assist</p>
                              </li>
                              <li className="margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  3X+ Increase in Coder Productivity
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          // data-aos="fade-down"
                          // data-aos-duration={800}
                        >
                          <div className="features9 ">
                            <ul>
                              <li className=" margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  Provider Revenue Impact
                                </p>
                              </li>
                              <li className=" margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  Elimination of Provider Abrasion
                                </p>
                              </li>
                              <li className=" margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  Less than 10 Minutes per Member per Year to
                                  Close Gaps in EHR
                                </p>
                              </li>
                              <li className=" margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  Agnostic In-App Concurrent to Patient
                                  Encounter
                                </p>
                              </li>
                              <li className="margin-b24 ts">
                                <span>
                                  {/* <i className="fa-solid fa-check" /> */}
                                  <img
                                    src="/assets/images/caseStudy/circle-arrow_12857732.png"
                                    alt="icons"
                                  />
                                </span>
                                <p className="solutionmarging">
                                  {" "}
                                  Net{" "}
                                  <a
                                    href="/cogentai"
                                    style={{ color: "rgb(9, 22, 147)" }}
                                  >
                                    {" "}
                                    Risk Adjustment Factor{" "}
                                  </a>
                                  ~$10K per Patient
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <h2
                      className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20"
                      style={{ color: "black" }}
                    >
                      Conclusion
                    </h2>

                    <p className="font-ks fotn-16 weight-500 lineh-26 color-15  margin-b20">
                      The implementation of real-time risk adjustment, accurate
                      ICD-10/HCC mapping, M.E.A.T. compliance, and coder assist
                      has transformed healthcare providers. The remarkable
                      efficiency in closing gaps in patient records in less than
                      10 minutes per member per year signifies a shift towards
                      streamlined and patient-centric healthcare operations.
                      This innovative solution empowers providers to manage
                      coding, compliance, and revenue with unprecedented
                      effectiveness.
                    </p>

                    <div className="border30" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Cta3 />
        </div>
      </Layout>
    </>
  );
}
