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
import ContactFormDesign from "../contactFormDesign/page";
import SedateAIBlogs from "../sedateai-blogs/page";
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
                          <h2 className="font-16 weight-700 lineh-26 color font-ks theme-get-tex">
                            Sedate AI
                          </h2>
                        </div>
                      </div>
                      <h3
                        className="font-lora font-22 lineh-17 weight-500 margin-b24 color-17"
                        data-aos="fade-left"
                        data-aos-duration={1000}
                      >
                        Enhanced Anesthesia Coding: Sedate AI Ensures ASA Code
                        Precision
                      </h3>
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
                    <h2 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Why Choose{" "}
                      <span style={{ color: "rgb(255, 57, 81)" }}>
                        Sedate AI
                      </span>
                    </h2>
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
                      <h2 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        1
                      </h2>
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
                      <h2 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        2
                      </h2>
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
                      <h2 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        3
                      </h2>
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
                      <h2 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        4
                      </h2>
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
                    <h2 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      How does{" "}
                      <span style={{ color: "rgb(255, 57, 81)" }}>
                        Sedate AI
                      </span>{" "}
                      functions
                    </h2>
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

          <SedateAIBlogs />
          <ContactFormDesign />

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
