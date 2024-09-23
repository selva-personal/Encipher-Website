"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";

import Certificate from "@/components/sections/Certificate";
import Link from "next/link";
import { sendMessagePost } from "../ApiService/apiservice";

import Toaster from "../../components/toaster/page";

import Head from "next/head";
import Script from "next/script";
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
        <link rel="canonical" href="https://encipherhealth.com/sedateai" />
        <title>Sedate AI | Encipher Health</title>
        <meta
          name="description"
          content="Ensuring accurate ASA code determination for precise billing and compliance in anesthesia coding workflows, it boosts efficiency and accuracy for improved patient care."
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

      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Sedate AI"
        img="/"
      >
        <div>
          <div
            className="about-section-area section-padding14 section-area-mobile"
            style={{ marginBottom: "120px" }}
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
                        src="/assets/images/sedateai/sedateai-dashboard.png"
                        alt="noImage"
                        className="about-img"
                      />
                      <img
                        src="/assets/images/sedateai/elementor4.png"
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
                        src="/assets/images/sedateai/sedateAI-logo.png"
                        alt="noImage"
                        className="about-img2 aniamtion-key-2"
                        style={{
                          borderRadius: "20px",
                          boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                        }}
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
                            Sedate AI
                          </h1>
                        </div>
                      </div>
                      <h2
                        className="font-lora font-22 lineh-17 weight-500 margin-b24 color-17"
                        data-aos="fade-left"
                        data-aos-duration={1000}
                      >
                        Enhanced Anesthesia Coding: Sedate AI Ensures ASA Code
                        Precision
                      </h2>
                      <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b24 colorp">
                        Sedate AI efficiently identifies essential anesthesia
                        components, ensuring precise ASA code determination from
                        sparse inputs, and adheres to client-specific and common
                        anesthesia procedures. This facilitates accurate billing
                        and ensures compliance with regulatory requirements,
                        enhancing efficiency and accuracy in anesthesia coding
                        workflows.
                      </p>
                      <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp">
                        This includes prioritizing the highest base value ASA
                        code, tailored to each client's needs. Additionally, it
                        seamlessly integrates all functionalities available in
                        Cogent AI, offering features like Allocation, Auditing,
                        Flags, Communication, and more. This comprehensive
                        approach enhances accuracy, efficiency, and compliance
                        in Anesthesia coding workflows, ultimately improving
                        patient care and outcomes.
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
                    className="case-study-header text-center "
                    style={{ marginBottom: "20px" }}
                  >
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Why Choose Sedate AI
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
                        <b
                          style={{
                            display: "inline-block",
                            marginRight: "3px",
                          }}
                        >
                          {" "}
                          Maximizing efficiency and security in file management:
                        </b>{" "}
                        Streamlined processing, fortified data protection, and
                        proactive oversight create a holistic approach for
                        effective management, reducing processing time and
                        enhancing overall productivity.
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
                        loading="lazy"
                        src="/assets/images/sedateai/file-processing-time.svg"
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
                        src="/assets/images/sedateai/Polygon25.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts  hoverbenifit"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        {" "}
                        Efficiency reduces file processing time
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
                        src="/assets/images/sedateai/data-protection.svg"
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
                        src="/assets/images/sedateai/Polygon24.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        Secure channels fortify data protection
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
                        src="/assets/images/sedateai/file-tracking.svg"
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
                        src="/assets/images/sedateai/Polygon21.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        {" "}
                        Efficient tracking streamlines file oversight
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
                        src="/assets/images/sedateai/protective-management.svg"
                        alt="noImage"
                      />
                    </div>

                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        4
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        src="/assets/images/sedateai/Polygon22.png"
                        alt="noImage"
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "16px", marginBottom: "0px" }}
                      >
                        Holistic overview fosters proactive management
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="counter3-area section-padding7  "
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
                    className="case-study-header text-center"
                    style={{ marginBottom: "23px" }}
                  >
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      How does Sedate AI functions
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
                        Boost efficiency in medical coding through precise ASA
                        code determination, proficient component identification,
                        adherence to customizable rules, and seamless
                        integration of functionalities, all aimed at enhancing
                        overall operational effectiveness and streamlining
                        coding processes for better outcomes.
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
                      src="/assets/images/sedateai/precise-asa-code.gif"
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
                      src="/assets/images/sedateai/proficient-component-identification.gif"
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
                      src="/assets/images/sedateai/customizable-rule-adherence.gif"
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
                      src="/assets/images/sedateai/integrated-functionality.gif"
                      alt="noImage"
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
              </div>
            </div>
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
            style={{ backgroundImage: "none", marginBottom: "60px" }}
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
              <div className="row">
                <div className="col-lg-4">
                  <div className="single-portfolio singlecase">
                    <div className="portfolio-images singleportfolio">
                      <img
                        src="/assets/images/sedateai/Healthcare-Efficiency-blog.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          Healthcare Efficiency: The 5 Essential Features of AI
                          Medical Coding Solutions
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Artificial intelligence reshapes medical coding amidst
                          evolving healthcare landscapes.
                        </p>
                        <Link
                          href="/blog/healthcare-efficiency-the-5-essential-features-of-ai-medical-coding-solutions"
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
                        src="/assets/images/sedateai/icd10-blog.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          ICD-10: What Medical Coders Need to Know
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Alphanumeric coding enhances specificity in medical
                          classification.
                        </p>
                        <Link
                          href="/blog/icd-10-what-medical-coders-need-to-know"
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
                        src="/assets/images/sedateai/AI-Powered-Precision.png"
                        alt="noImage"
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <p className="color-17">
                          AI-Powered Precision: The Modern Approach to Medical
                          Coding and Billing
                        </p>
                      </h1>

                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Rapid healthcare evolution sees AI transforming
                          medical coding and billing.
                        </p>
                        <Link
                          href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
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

          <div>
            <div
              className="contact2-section-area "
              style={{ paddingTop: "70px" }}
            >
              {/* <img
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
          </div>

          <Cta3 />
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

{
  /* <meta
property="og:title"
content="Precise Anesthesia Coding with Sedate AI: ASA Code Precision"
/>
<meta
property="og:description"
content="Ensuring accurate ASA code determination for precise billing and compliance in anesthesia coding workflows, it boosts efficiency and accuracy for improved patient care."
/>
<meta property="og:url" content="https://encipherhealth.com/sedateai" /> */
}
