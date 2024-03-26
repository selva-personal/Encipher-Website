import Cta3 from "@/components/sections/Cta3";

import Tables1 from "../table/page";
import Tables2 from "../table2/page";
import { InfoCircleOutlined } from "@ant-design/icons";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  return (
    <>
      <Head>
        <link
          rel="canonical"
          href="https://encipherhealth.com/casestudy"
        ></link>

        <title>Case Study Precision Coding Challenge</title>
        <meta
          property="og:title"
          content="Case Study Precision Coding Challenge
"
        ></meta>
        <meta
          property="og:description"
          content="Discover how Encipher Health's automated coding solution transformed a healthcare provider's manual coding challenges, leading to accurate RAF scores and revenue optimization.  "
        />
        <meta
          property="og:url"
          content="https://encipherhealth.com/contact"
        ></meta>
      </Head>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Case Study">
        <div>
          <div className="blogleft-section-area section-padding5">
            <div className="container">
              <div className="row">
                <div className="col-lg-1" />
                <div className="col-lg-10">
                  <div className="blogleftinner3-area p-0">
                    <img
                      src="/assets/images/sectionImage1/casestudy.png"
                      alt=""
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
                                  src="/assets/images/caseStudy/Author13.jpeg"
                                  alt=""
                                  // style={{ marginRight: "10px" }}
                                />
                                {" "}
                                Customer
                              </h1>
                              <p className="font-outfit font-16 lineh-16 color-15 weight-400 counterCenter ">
                                US Healthcare Providers & Medical Coders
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
                                  src="/assets/images/caseStudy/company.jpeg"
                                  alt=""
                                  // style={{ marginRight: "10px" }}
                                />
                                {" "}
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
                                  src="/assets/images/caseStudy/Industry.jpeg"
                                  alt=""
                                  // style={{ marginRight: "10px" }}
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
                                  src="/assets/images/caseStudy/Author.jpeg"
                                  alt=""
                                  // style={{ marginRight: "10px" }}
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
                              <h3
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Challenges
                              </h3>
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
                              <h3
                                className="font-lora  lineh-42 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Title
                              </h3>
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
                              <h3
                                className="font-outfit font-20  lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Calculated RAF Score:
                              </h3>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 margin-b20 "
                                style={{ color: "red" }}
                              >
                                0.427
                              </p>
                              <h3
                                className="font-outfit  font-20 lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Annual Revenue:
                              </h3>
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
                    <h3
                      className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20"
                      style={{ color: "black" }}
                    >
                      Former circumstances:
                    </h3>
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
                              <h3
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Solutions
                              </h3>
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
                              <h3
                                className="font-lora  lineh-42 weight-500 color-h7 "
                                data-aos="fade-left"
                                // data-aos-duration={1200}
                                // style={{ color: "black" }}
                              >
                                Title
                              </h3>

                              <p className="font-ks font-16 weight-500 color-hp lineh-26 ">
                                Automated Coding Accuracy Implementation
                              </p>
                              <h3
                                className="font-lora font-20  lineh-42 weight-500 color-h7 "
                                style={{ color: "black" }}
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                              >
                                Accurate Risk Adjustment Factor
                              </h3>
                              <h3
                                className="font-lora font-20  lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Calculated RAF Score:
                              </h3>
                              <p
                                className="font-ks font-16 weight-500  lineh-26 margin-b20"
                                style={{ color: "green" }}
                              >
                                1.776
                              </p>
                              <h2
                                className="font-lora font-20   lineh-10 weight-500 color-h7 "
                                // data-aos="fade-left"
                                // data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Annual Revenue:
                              </h2>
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
                    <h3
                      className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20 "
                      style={{ color: "black" }}
                    >
                      Present circumstances: Introducing COGENT AI
                    </h3>

                    <div style={{ marginBottom: "30px" }}>
                      <Tables2 />
                    </div>
                    <div className="about2-section-area ">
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

                    <div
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
                                  Net Risk Adjustment Factor ~$10K per Patient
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

                    {/* <img
                      src="/assets/images/sectionimg/blogleftimg2.png"
                      alt=""
                      className="w-100 innerimg"
                    /> */}
                    {/* <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t32">
                      Organizational Development And Leadership Consulting
                    </h1>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                      With years of experience across a diverse range of
                      industries, we understand the challenges you face. Our
                      proven track record of delivering results speaks to our
                      commitment to excellence. Whether you're a startup seeking
                      to disrupt the market or an established corporation
                      looking to streamline operations, our tailored approach
                      ensures that your unique needs are met.
                    </p> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Share your expert insights, tips, and advice
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Detail your consulting process and methodology
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Include a contact form for visitors to submit
                            inquiries
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area m-0">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            List the industries you specialize in and have
                            experience with
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="peragraph-pera peragraeabg">
                      <p className="font-16 font-ks font-16 lineh-26 weight-500 color ts">
                        Don't just take our word for it. Explore our case
                        studies to see how we've transformed to be businesses
                        like yours. Discover how we've helped companies increase
                        market share, boost a revenues, and enhance their
                        competitive edge. Digital Transformation: Leverage
                        technology to transform your business and meet evolving
                        customer demands.
                      </p>
                    </div> */}
                    {/* <div className="row align-items-center">
                      <div className="col-lg-6">
                        <div className="moda-blog-area">
                          <div className="modal-img">
                            <img
                              src="/assets/images/sectionimg/modalimg1.png"
                              alt=""
                            />
                          </div>
                          <VideoPopup />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="modal-textarea">
                          <h1 className="font-24 font-lora weight-500 color-29 margin-b20">
                            Unleash Your Business Potential
                          </h1>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">
                            {" "}
                            These titles can help create a compelling narrative
                            that encourages visitors to explore further and
                            engage with your business.
                          </p>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  Business Planning
                                </p>
                              </li>
                            </ul>
                          </div>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  International Business{" "}
                                </p>
                              </li>
                            </ul>
                          </div>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  Business Finance Planning
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    {/* <div className="border30 borderpadding" /> */}
                    {/* <div className="postsocial-area">
                      <div className="posttags">
                        <ul>
                          <li>
                            <p className="font-ks fon-16 lineh-16 weight-600 color-29">
                              Post Tags:
                            </p>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Consulting
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Business
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Finance
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="share-area">
                        <ul>
                          <li>
                            <p className="font-ks fon-16 lineh-16 weight-600 color-29">
                              Social Share:
                            </p>
                          </li>
                          <li>
                            <Link href="#" className="color-29">
                              <i className="fa-brands fa-x-twitter" />
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="color-29">
                              <i className="fa-brands fa-facebook-f" />
                            </Link>
                          </li>
                          <li>
                            <Link href="#" className="color-29">
                              <i className="fa-brands fa-instagram" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div> */}
                    {/* <div className="boredr30 borderpadding1" /> */}
                    {/* <h1 className="font-24 weight-600 color-29 font-lora ">
                      Blog Comments (2)
                    </h1> */}
                    {/* <div className="reply-section-area margin-b30 margin-t32">
                      <div className="replyfleex-area">
                        <div className="repl-boxarea">
                          <div className="replyimg">
                            <img
                              src="/assets/images/sectionimg/replyimg1.png"
                              alt=""
                            />
                          </div>
                          <div className="reply-text">
                            <Link href="#" className="color-29">
                              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                Matthew Larson
                              </h1>
                            </Link>
                            <Link href="#" className="color-30">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                08 May 2023
                              </p>
                            </Link>
                          </div>
                        </div>
                        <Link href="#" className="color-30">
                          <span className="font-ks font-16 weight-600 color-29 lineh-20">
                            <i className="fa-solid fa-reply" />
                            Reply
                          </span>
                        </Link>
                      </div>
                      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                        As a small business owner, I was struggling to identify
                        the best growth strategies. Your Consulting Firm Name]
                        provided game-changing insights that not only increased
                        my revenue but also helped me optimize my operations.{" "}
                      </p>
                    </div> */}
                    {/* <div className="reply-section-area">
                      <div className="replyfleex-area">
                        <div className="repl-boxarea">
                          <div className="replyimg">
                            <img
                              src="/assets/images/sectionimg/replyiimg2.png"
                              alt=""
                            />
                          </div>
                          <div className="reply-text">
                            <Link href="#" className="color-29">
                              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                Sergio Daugherty
                              </h1>
                            </Link>
                            <Link href="#" className="color-30">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                08 Sep 2023
                              </p>
                            </Link>
                          </div>
                        </div>
                        <span className="font-ks font-16 weight-600 color-29 lineh-20">
                          <i className="fa-solid fa-reply" />
                          Reply
                        </span>
                      </div>
                      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                        As a small business owner, I was struggling to identify
                        the best growth strategies. Your Consulting Firm Name]
                        provided game-changing insights that not only increased
                        my revenue but also helped me optimize my operations.{" "}
                      </p>
                    </div> */}
                    {/* <div className="blogontact-section-area">
                      <h1 className="font-24 weight-600 color-29 font-lora margin-b">
                        Leave a Reply
                      </h1>
                      <p className="font-ks font-16 lineh-26 weight-500 color-30">
                        Provide clear contact information, including phone
                        number, email, and address.
                      </p>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input type="text" placeholder="First Name" />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="text"
                              placeholder="Last Name"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="email"
                              placeholder="Email"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="number"
                              placeholder="Phone"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="bloginput">
                            <input
                              type="text"
                              placeholder="Subject"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="bloginput">
                            <textarea
                              cols={30}
                              rows={10}
                              placeholder="Message"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12 text-right">
                          <div className="textbtn">
                            <button
                              type="submit"
                              className="quitobtn font-ks font-16 lineh-16 weight-700 color text-right"
                            >
                              Submit Now{" "}
                              <span>
                                <i className="fa-solid fa-arrow-right" />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*===== BLOGLEFT  END=======*/}
          {/*===== BLOGLEFT BLOG STARTS=======*/}
          {/* <div className="blogleft-blog-section-area section-padding8">
            <div className="container">
              <div className="row">
                <div className="col-lg-6 m-auto">
                  <div className="blog-left-header text-center margin-b60">
                    <h1 className="font-lora font-40 lineh-50 weight-600 color-29">
                      Read Our More Blog
                    </h1>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6">
                  <div className="blog1-boxarea">
                    <div className="blog1-img">
                      <img src="/assets/images/sectionimg/blog4.png" alt="" />
                    </div>
                    <div className="blog1-padding">
                      <div className="blog1-text">
                        <img src="/assets/images/icons/vector1.png" alt="" />
                        <Link href="#" className="color-ni">
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Investment strategies: Building wealth with confidence
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6">
                  <div className="blog1-boxarea">
                    <div className="blog1-img">
                      <img src="/assets/images/sectionimg/blog5.png" alt="" />
                    </div>
                    <div className="blog1-padding">
                      <div className="blog1-text">
                        <img src="/assets/images/icons/vector1.png" alt="" />
                        <Link href="#" className="color-ni">
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Retirement planning: Securing your golden years
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6">
                  <div className="blog1-boxarea">
                    <div className="blog1-img">
                      <img src="/assets/images/sectionimg/blog6.png" alt="" />
                    </div>
                    <div className="blog1-padding">
                      <div className="blog1-text">
                        <img src="/assets/images/icons/vector1.png" alt="" />
                        <Link href="#" className="color-ni">
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Building an emergency fund: Financial safety net consult
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          {/*===== BLOGLEFT BLOG END=======*/}
          {/*===== CTA STARST=======*/}
          <Cta3 />
          {/* <div className="cta5-section-area section-padding4">
            <img
              src="/assets/images/elementor/elementor72.png"
              alt=""
              className="elementors72"
            />
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="cta5-auhtor6-area">
                    <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">
                      Get expert Law advice on criminal strategies
                    </h1>
                    <p className="font-ks font-16 lineh-26 weight-500 color-21">
                      We believe that informed clients make better Law
                      decisions. As part of our service, we'll provide
                      educational resources and workshops to help.
                    </p>
                  </div>
                </div>
                <div className="col-lg-2" />
                <div className="col-lg-4">
                  <div className="cta5-btn5-sexction">
                    <Link
                      href="/contact1"
                      className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16"
                    >
                      Get Law Advice
                      <span>
                        <i className="fa-solid fa-arrow-right" />
                      </span>
                    </Link>
                    <Link
                      href="/contact2"
                      className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16"
                    >
                      Contact Us
                      <span>
                        <i className="fa-solid fa-arrow-right" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <img
              src="/assets/images/elementor/elementor72.png"
              alt=""
              className="elementors73"
            />
          </div> */}
        </div>
      </Layout>
    </>
  );
}
