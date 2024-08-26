"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Certificate from "@/components/sections/Certificate";
import Cta3 from "@/components/sections/Cta3";

import Link from "next/link";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";

import Head from "next/head";
import Script from "next/script";
import RafScoreCalculator from "../rafformcalculator/page";
import RafScoreDesign from "../rafCalculationDesign/page";
export default function Home() {
  const [inputValue, setInputValue] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    first_name: "",
    last_name: "",
    // phone_number: '',
    email: "",
    message: "",
  });

  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Subscribed Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("submit");

  const handleChange = async (e) => {
    const key = e.target.name;
    const value = e.target.value;
    setInputValue({ ...inputValue, [key]: value });
    setErrors({
      ...errors,
      [key]: value ? "" : `*${key.replace("_", " ")} is required`,
    });
  };

  const formSubmit = async () => {
    let formValid = true;
    const newErrors = { ...errors };

    Object.keys(inputValue).forEach((key) => {
      if (key !== "phone_number" && !inputValue[key]) {
        formValid = false;
        newErrors[key] = `*${key.replace("_", " ")} is required`;
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (key === "email" && inputValue[key]) {
        if (!emailRegex.test(inputValue[key])) {
          formValid = false;
          newErrors[key] = "*invalid email address";
        }
      }

      const clientname = /^[a-zA-Z]{1,15}[a-zA-Z0-9._%-]{0,10}/;
      if (key === "first_name" && inputValue[key]) {
        if (inputValue[key].length <= 20) {
          if (!clientname.test(inputValue[key])) {
            formValid = false;
            newErrors[key] = "*invalid first name";
          }
        } else {
          formValid = false;
          newErrors[key] = "*valid only 20 characters";
        }
      }

      if (key === "last_name" && inputValue[key]) {
        if (inputValue[key].length <= 20) {
          if (!clientname.test(inputValue[key])) {
            formValid = false;
            newErrors[key] = "*invalid last name";
          }
        } else {
          formValid = false;
          newErrors[key] = "*valid only 20 characters";
        }
      }

      if (key === "phone_number" && inputValue[key]) {
        if (inputValue[key].length > 20) {
          formValid = false;
          newErrors[key] = "*invalid phone number";
        }
      }
      if (key === "message" && inputValue[key]) {
        if (!clientname.test(inputValue[key])) {
          formValid = false;
          newErrors[key] = "*invalid message";
        }
      }
    });

    if (formValid) {
      setBtnTitle("Loading...");
      const result = await sendMessagePost(inputValue);
      if (result?.status == 200) {
        setInputValue({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          message: "",
        });

        setBtnTitle("Submit");
        setToasterOpen(true);
        setToasterCondition("SUCCESS");
        setToasterMessage("Send Message Sucessfully");
      } else {
        setBtnTitle("Submit");
        setToasterOpen(true);
        setToasterCondition("FAILURE");
        setToasterMessage("Send Message Failed");
      }
    }
    setBtnTitle("Submit");
    setErrors(newErrors);
  };

  return (
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/cogentai" />
        <title>
          Efficient Healthcare Coding Enabled by Real-Time Documentation
        </title>
        <meta
          name="description"
          content="Cogent AI conducts real-time clinical documentation assessment, ensuring accuracy in coding, compliance, and efficiency in healthcare workflows."
        />
        <meta
          property="og:title"
          content="Efficient Healthcare Coding Enabled by Real-Time Documentation"
        />
        <meta
          property="og:description"
          content="Cogent AI conducts real-time clinical documentation assessment, ensuring accuracy in coding, compliance, and efficiency in healthcare workflows."
        />
        <meta property="og:url" content="https://encipherhealth.com/cogentai" />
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
        breadcrumbTitle="RAF Totalizer"
        img="/"
      >
        <div>
          <div
            className="about-section-area section-padding14 section-area-mobile"
            style={{ marginBottom: "111px" }}
          >
            <div className="container">
              <div className="row align-items-center">
                <div
                  className="col-lg-6"
                  data-aos="zoom-out"
                  data-aos-duration={1000}
                >
                  <div className="about-author-imges">
                    <div className="about1-img">
                      <img
                        src="/assets/images/raf-totalizer/raf-dashboard.jpg"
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
                        src="/assets/images/raf-totalizer/RAF-LOGO.png"
                        alt="noImage"
                        className="about-img2 aniamtion-key-2 "
                        style={{ width: "150px" }}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-6"
                  data-aos="fade-left"
                  data-aos-duration={1000}
                >
                  <div className="about-pages-area about-pages2-area">
                    <div className="about-textarea">
                      <div
                        className="theme-btn2 margin-t32 margin-b10"
                        data-aos="fade-left"
                        data-aos-duration={1200}
                      >
                        <div style={{ width: "100%" }}>
                          <h1 className="font-16 weight-700 lineh-26 color font-ks theme-get-tex">
                            RAF Totalizer
                          </h1>
                        </div>
                      </div>
                      <h2
                        className="font-lora font-22 lineh-17 weight-500 margin-b24 color-17"
                        data-aos="fade-left"
                        data-aos-duration={1000}
                      >
                        Accurate RAF scoring ensures compliance and optimizes
                        reimbursements
                      </h2>
                      <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b24 colorp">
                        Accurately determining the Risk Adjustment Factor (RAF)
                        Score on the initial attempt is crucial for healthcare
                        organizations. It not only helps maintain efficient
                        operational processes but also ensures compliance with
                        regulations, secures appropriate reimbursements, and
                        ultimately enhances patient well-being across all
                        aspects of risk-adjusted care delivery.
                      </p>
                      <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b10 colorp">
                        The formula to calculate Risk Adjusted Measure Score is:
                      </p>
                      {/* <div className="formulaContainer margin-b24">
                        <div className="formulatTitle">
                          {" "}
                          <b>RAMS &#61;</b>
                        </div>
                        <div className="formulaborder">
                          <div className="formulaOutcomes">
                            <b>Expected Outcomes </b>
                          </div>
                          <div className="border31" />
                          <div>
                            <b>Actual Outcomes</b>
                          </div>
                        </div>
                        <div className="formulaAverage">
                          <b>&times; National Average</b>
                        </div>
                      </div> */}

                      <div>
                        <img
                          src="/assets/images/raf-totalizer/rams.png"
                          alt="Alternative content for small screens"
                          className="smallScreenImage"
                        />

                        <div className="bigScreenFormula">
                          <div className="formulaContainer margin-b24">
                            <div className="formulatTitle">
                              {" "}
                              <b>RAMS &#61;</b>
                            </div>
                            <div className="formulaborder">
                              <div className="formulaOutcomes">
                                <b>Expected Outcomes </b>
                              </div>
                              <div className="border31" />
                              <div>
                                <b>Actual Outcomes</b>
                              </div>
                            </div>
                            <div className="formulaAverage">
                              <b>&times; National Average</b>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp margin-b24">
                        By leveraging advanced tools and analytics, healthcare
                        providers can enhance the accuracy of their RAF scores,
                        leading to better financial and health outcomes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="works11-section-area "
            style={{ padding: "70px 0px" }}
          >
            <div className="container">
              <div className="row">
                <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                  style={{}}
                >
                  <div
                    className="case-study-header text-center margin-b60"
                    style={{ marginBottom: "23px" }}
                  >
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Why Choose RAF Totalizer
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
                        RAF Totalizers empower healthcare providers to assess
                        risks accurately, optimize reimbursements, allocate
                        resources effectively, and ensure compliance with
                        regulations. These tools are essential for enhancing
                        patient care and sustaining financial health in a
                        competitive landscape.
                      </p>
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="row"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                >
                  <div className="work-iimigrationarea workimmigration backhav1 text-center">
                    <div
                      className="work-iconarea "
                      style={{ background: "rgb(79 186 205)" }}
                    >
                      <img
                        src="/assets/images/cogentai/time-span.svg"
                        alt="noImage"
                      />
                    </div>

                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        1
                      </h1>
                    </div>
                    <div className="work-textarea " style={{ height: "143px" }}>
                      <img
                        src="/assets/images/cogentai/Polygon25.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts  hoverbenifit"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        {" "}
                        <b>Accurate Risk Assessment</b> Empowers providers to
                        identify and manage high-risk patients effectively
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                  data-aos-easing="linear"
                >
                  <div className="work-iimigrationarea workimmigration backhav2 text-center">
                    <div
                      className="work-iconarea"
                      style={{ background: "#860DCC" }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/tackle-coding-complexities.svg"
                        alt="noImage"
                      />
                    </div>

                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        2
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Polygon24.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        {" "}
                        <b> Optimized Reimbursement</b> Providers maximize
                        reimbursements with precise RAF score calculations
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                >
                  <div className="work-iimigrationarea workimmigration backhav4 text-center">
                    <div
                      className="work-iconarea"
                      style={{ background: "#2736FF" }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/validate-patients-charts.svg"
                        alt="noImage"
                      />
                    </div>

                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        3
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Polygon21.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        {" "}
                        <b>Resource Allocation</b> <br></br> Identifies
                        intensive care patients for efficient resource
                        distribution
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1400}
                  data-aos-easing="linear"
                >
                  <div className="work-iimigrationarea workimmigration backhav3 text-center">
                    <div
                      className="work-iconarea"
                      style={{ background: "#360182" }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/past-inspections-database.svg"
                        alt="noImage"
                        style={{
                          paddingLeft: "6px",
                          paddingBottom: "6px",
                          width: "58px",
                        }}
                      />
                    </div>

                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        4
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Polygon22.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        <b>Compliance and Reporting</b> Ensures CMS compliance
                        through accurate RAF calculations, avoiding penaltie
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="counter3-area section-padding7  "
            style={{ paddingTop: "70px 0px" }}
          >
            <div className="container">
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
                        automate risk assessments. By categorizing diagnoses
                        into HCCs and generating insightful reports, they
                        enhance resource allocation and ensure regulatory
                        compliance, ultimately improving patient care outcomes.
                      </p>
                    </p>
                  </div>
                </div>
              </div>

              <div className="row">
                <div
                  className="col-lg-3 col-md-6 horizintal-view"
                  data-aos="fade-up"
                  data-aos-duration={800}
                >
                  <div className="teamconnection-area">
                    <img
                      loading="lazy"
                      src="assets/images/raf-totalizer/Data-Integration.gif"
                      alt="noImage"
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6 horizintal-view"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                >
                  <div className="teamconnection-area">
                    <img
                      loading="lazy"
                      src="assets/images/raf-totalizer/HCC-Grouping.gif"
                      alt="noImage"
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6 horizintal-view"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <div className="teamconnection-area">
                    <img
                      loading="lazy"
                      src="assets/images/raf-totalizer/Automated-Calculations.gif"
                      alt="noImage"
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6 horizintal-view"
                  data-aos="fade-up"
                  data-aos-duration={1400}
                >
                  <div className="teamconnection-area">
                    <img
                      loading="lazy"
                      src="assets/images/raf-totalizer/Reporting-and-Analysis.gif"
                      alt="noImage"
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
              </div>
            </div>

            <RafScoreCalculator />
          </div>
          <div
            className="counter2-section-area-first case-study-scetion-area"
            style={{ backgroundColor: "#f5f6fe" }}
          >
            {/* <img
              loading="lazy"
              src="/assets/images/icons2/line3.png"
              alt="noImage"
              className="elementor-10"
            /> */}
            <div className="container ">
              <div className="row">
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={800}
                >
                  <div className="countre2-boxarea certificate-box text-center">
                    <div className="counter-box">
                      <img
                        loading="lazy"
                        src="/assets/images/certificate/hipaa.png"
                        alt="noImage"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1000}
                >
                  <div className="countre2-boxarea certificate-box text-center">
                    <div className="counter-box">
                      <img
                        loading="lazy"
                        src="/assets/images/certificate/iso-27001-2013.png"
                        alt="noImage"
                        className="certificate_iso_imge"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1200}
                >
                  <div className="countre2-boxarea certificate-box text-center">
                    <div className="counter-box">
                      <img
                        loading="lazy"
                        src="/assets/images/certificate/iso-9001-2015.png"
                        alt="noImage"
                        className="certificate_iso_imge"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-3 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1400}
                >
                  <div className="countre2-boxarea certificate-box text-center">
                    <div className="counter-box">
                      <img
                        loading="lazy"
                        src="/assets/images/certificate/iso-20000-2018.png"
                        alt="noImage"
                        className="certificate_iso_imge"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <img
              loading="lazy"
              src="/assets/images/icons2/halfcircle.png"
              alt="noImage"
              className="elementor-3 aniamtion-key-2"
            /> */}
          </div>

          <div
            className="case-study-scetion-area "
            style={{ backgroundImage: "none" }}
          >
            <div className="container">
              <div className="row">
                <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                  style={{ marginTop: "70px" }}
                >
                  <div className="case-study-header text-center margin-b60">
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Related Blogs
                    </h1>
                  </div>
                </div>
              </div>
              <div className="row" style={{ marginBottom: "60px" }}>
                <div className="col-lg-4">
                  <div className="single-portfolio singlecase">
                    <div className="portfolio-images singleportfolio">
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Navigating-the-Benifits.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          Navigating the Benifits: Risk Adjustment Programs for
                          Providers in Value-Based Healthcare
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Expanding value-based contracts with payers burdens
                          clinical teams administratively.
                        </p>
                        <Link
                          href="/blog/risk-adjustment-programs-for-providers-in-value-based-healthcare"
                          className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        >
                          LEARN MORE{" "}
                          <span>
                            <i className="fa-solid fa-arrow-right-long" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="single-portfolio singlecase">
                    <div className="portfolio-images singleportfolio">
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Decoding-Reimbursement.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          Decoding Reimbursement: The Crucial Role of HCC Coding
                          in Health Plans{" "}
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          The healthcare landscape is rapidly changing, and
                          artificial intelligence (AI) is playing a crucial
                          role.
                        </p>
                        <Link
                          href="/blog/decoding-reimbursement-the-crucial-role-of-hcc-coding-in-health-plans"
                          className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        >
                          LEARN MORE{" "}
                          <span>
                            <i className="fa-solid fa-arrow-right-long" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="single-portfolio singlecase">
                    <div className="portfolio-images singleportfolio">
                      <img
                        loading="lazy"
                        src="/assets/images/cogentai/Elevating-Healthcare.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          Elevating Healthcare: 8 AI Revolution in Prospective
                          Risk Adjustment Strategies
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          AI integration transforms healthcare, driving
                          efficiency and precision.
                        </p>
                        <Link
                          href="/blog/elevating-healthcare-8-ai-revolution-in-prospective-risk-adjustment-strategies"
                          className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                        >
                          LEARN MORE{" "}
                          <span>
                            <i className="fa-solid fa-arrow-right-long" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="contact2-section-area "
            style={{ paddingTop: "70px" }}
          >
            {/* <img
              loading="lazy"
              src="/assets/images/icons2/halfcircle.png"
              alt="noImage"
              className="elementor14 aniamtion-key-1"
            /> */}
            <div className="container">
              <div className="row">
                <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                >
                  <div className="contact2-header text-center margin-b60">
                    <span
                      className="font-outfit font-16 lineh-16 weight-500  aropaln2 d-inline-block margin-b24"
                      style={{ color: "#0D1FCF" }}
                    >
                      Contact Us
                    </span>

                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Get In Touch With Us Today
                    </h1>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12" style={{ marginBottom: "60px" }}>
                  <div className="contact2-all-contact contact2inner">
                    <div className="row align-items-center">
                      <div className="col-lg-6">
                        <div className="contact2-maincontact">
                          <h1 className="font-24 font-lora lineh-24 color-29 weight-600 margin-b">
                            Send Us A Message
                          </h1>
                          <p className="font-16 font-ks lineh-26 weight-500 color-30 margin-b24">
                            Our response time is within 30 minutes during
                            business hours
                          </p>
                          <div className="contact-from-area">
                            <div className="row">
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <input
                                    type="text"
                                    placeholder="First Name"
                                    value={inputValue.first_name}
                                    id="first_name"
                                    name="first_name"
                                    onChange={handleChange}
                                  />
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.first_name}
                                  </span>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <input
                                    type="text"
                                    placeholder="Last Name"
                                    id="last_name"
                                    name="last_name"
                                    value={inputValue.last_name}
                                    onChange={handleChange}
                                  />
                                </div>
                                <span
                                  style={{ color: "red" }}
                                  className="error"
                                >
                                  {errors.last_name}
                                </span>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <input
                                    type="number"
                                    placeholder=" Phone Number"
                                    id="phone_number"
                                    name="phone_number"
                                    maxLength="20"
                                    value={inputValue.phone_number}
                                    onChange={handleChange}
                                  />
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.phone_number}
                                  </span>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <input
                                    type="email"
                                    placeholder="Email Address"
                                    id="email"
                                    name="email"
                                    required
                                    value={inputValue.email}
                                    onChange={handleChange}
                                  />
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.email}
                                  </span>
                                </div>
                              </div>

                              <div className="col-lg-12">
                                <div className="textarea">
                                  <textarea
                                    value={inputValue.message}
                                    cols={30}
                                    rows={10}
                                    id="message"
                                    name="message"
                                    placeholder="Message"
                                    onChange={handleChange}
                                  />
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.message}
                                  </span>
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <div className="contact5-btn5 margin-t32 text-left">
                                  <button
                                    className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5"
                                    type="submit"
                                    style={{
                                      background:
                                        "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                    }}
                                    onClick={() => formSubmit()}
                                  >
                                    {btnTitle}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="contact-padding">
                          <div className="contact2-auhtor-section contacrtblogbg">
                            <div className="clock-area">
                              <img
                                loading="lazy"
                                src="assets/images/icons/clock1.svg"
                                alt="noImage"
                              />
                            </div>

                            <div className="contact-location">
                              <h1 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                                Contact us
                              </h1>
                              <p>USA Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 margin-b20 ">
                                1007 N Orange St. 4th Floor Ste. 1382
                                Wilmington,
                                <br /> New Castle, DE- 19801
                              </p>
                              <p>India Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                                No 11, Ground Floor, Tek Tower, OMR,
                                Thoraipakkam,
                                <br />
                                Chennai, TN- 600097
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="contact-padding margin-t">
                          <div className="contact2-auhtor-section contacblogbg contacrtblogbg">
                            <div className="clock-area">
                              <img
                                loading="lazy"
                                src="assets/images/icons/phone4.svg"
                                alt="noImage"
                              />
                            </div>
                            <div className="contact-location">
                              <h1 className="font-20 font-lora lineh-24 color weight-600 margin-b">
                                Call or text
                              </h1>
                              <p className="font-ks font-16 lineh-26 color weight-400 ">
                                <p className="color">+1 (302) 956-4566</p>
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="contact-padding margin-t ">
                          <div className="contact2-auhtor-section contacrtblogbg">
                            <div className="clock-area">
                              <img
                                loading="lazy"
                                src="assets/images/icons/email3.svg"
                                alt="noImage"
                              />
                            </div>
                            <div className="contact-location">
                              <h1 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                                Email us today
                              </h1>
                              <p className="font-ks font-16 lineh-26 color-30 weight-400 ">
                                <p className="color-17">
                                  contact@encipherhealth.com
                                </p>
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
            {/* <img
              src="/assets/images/icons2/line1(1).png"
              className="elementor13"
              alt="noImage"
            /> */}
          </div>

          <Cta3 />
          <div
            className="events_main_container  case-study-scetion-area "
            style={{
              display: "flex",
              justifyContent: "center",
              backgroundImage: "none",
            }}
          ></div>
        </div>
      </Layout>
      <Toaster
        open={toasterOpen}
        setOpen={setToasterOpen}
        message={toasterMessage}
        condition={toasterCondition}
      />
    </>
  );
}
