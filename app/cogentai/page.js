"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import Certificate from "@/components/sections/Certificate";
import Cta3 from "@/components/sections/Cta3";

import { subscribePost } from "../ApiService/apiservice";
import Link from "next/link";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import CounterUp from "@/components/elements/CounterUp";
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
  // const [toasterOpen, setToasterOpen] = useState(false);
  // const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  // const [toasterMessage, setToasterMessage] = useState(
  //   "Send message Sucessfully"
  // );
  // const [btnTitle, setBtnTitle] = useState("Submit");

  // const handleChange = async (e) => {
  //   const key = e.target.name;
  //   const value = e.target.value;
  //   setInputValue({ ...inputValue, [key]: value });
  // };

  // const formSubmit = async () => {
  //   if (inputValue.email != "") {
  //     setBtnTitle("Loading...");
  //     var result = await sendMessagePost(inputValue);
  //     if (result?.status == 200) {
  //       setInputValue({
  //         first_name: "",
  //         last_name: "",
  //         email: "",
  //         phone_number: "",
  //         message: "",
  //       });
  //       setBtnTitle("Submit");
  //       setToasterOpen(true);
  //       setToasterCondition("SUCCESS");
  //       setToasterMessage("Send Message Sucessfully");
  //     } else {
  //       setBtnTitle("Submit");
  //       setToasterOpen(true);
  //       setToasterCondition("FAILURE");
  //       setToasterMessage("Send Message Failed");
  //     }
  //   }
  // };
  const [inputValuesub, setInputValuesub] = useState({
    email: "",
  });
  const [errors, setErrors] = useState({
    first_name: "",
    last_name: "",
    // phone_number: '',
    email: "",
    message: "",
  });
  const [errorsub, setErrorsub] = useState(false);
  const [errormsg, setErrormsg] = useState("");
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Subscribed Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("submit");
  const [btnsub, setBtnSub] = useState("Subscribe");
  const handleChangesub = async (e) => {
    setErrorsub(false);
    const key = e.target.name;
    const value = e.target.value;
    setInputValuesub({ ...inputValuesub, [key]: value });
  };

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

    // if (selectedItems === null || selectedItems.length === 0) {
    //   formValid = false;
    //   setSuberror(true);
    // }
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
      // const clientname = /^[a-zA-Z0-9._%-]+/;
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
    // Object.keys(inputValue).forEach((key) => {
    //   if (!inputValue[key]) {
    //     formValid = false;
    //     newErrors[key] = `*${key.replace('_', ' ')} is required`;
    //   }

    // });

    if (formValid) {
      setBtnTitle("Loading...");
      var result = await sendMessagePost(inputValue);
      if (result?.status == 200) {
        setInputValue({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          message: "",
        });
        // setSelectedItems([]);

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

  const formSubmitsub = async (event) => {
    // console.log(inputValue)
    event.preventDefault();
    if (inputValuesub.email != "") {
      var regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
      if (regex.test(inputValuesub.email)) {
        setErrorsub(false);
        // const form = event.currentTarget;
        setBtnSub("Loading...");
        var result = await subscribePost(inputValuesub);
        if (result?.status == 200) {
          setInputValuesub({
            email: "",
          });
          setBtnSub("Subscribe");
          setBtnTitle("Submit");
          setToasterOpen(true);
          setToasterCondition("SUCCESS");
          setToasterMessage("Subscribed Sucessfully");
        } else {
          setBtnSub("Subscribe");
          setBtnTitle("Submit");
          setToasterOpen(true);
          setToasterCondition("FAILURE");
          setToasterMessage("Subscribed Failed");
        }
      } else {
        setBtnSub("Subscribe");
        setErrormsg("Place enter the valid email address");
        setErrorsub(true);
      }
    } else {
      // console.log(inputValue.email)
      setBtnSub("Subscribe");
      setErrormsg("Place enter the email address");
      setErrorsub(true);
    }
  };
  useEffect(() => {}, []);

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
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/cogentai"></link>
        <title>Cogent AI | Encipher Health</title>
        <meta
          property="og:title"
          content="Efficient Healthcare Coding Enabled by Real-Time Documentation
"
        ></meta>
        <meta
          property="og:description"
          content="Cogent AI conducts real-time clinical documentation assessment, ensuring accuracy in coding, compliance, and efficiency in healthcare workflows."
        />
        <meta
          property="og:url"
          content="https://encipherhealth.com/cogentai"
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

      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Cogent AI"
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
                        src="/assets/images/cogentai/Cogentai-Dashboard.png"
                        alt=""
                        className="about-img"
                      />
                      <img
                        src="/assets/images/cogentai/elementor4.png"
                        alt=""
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
                        src="/assets/images/cogentai/cogentai-logo.png"
                        alt=""
                        className="about-img2 aniamtion-key-2 "
                        style={{ width: "250px" }}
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
                          <div className="font-16 weight-700 lineh-26 color font-ks theme-get-tex">
                            Cogent AI
                          </div>
                        </div>
                      </div>
                      <h1
                        className="font-lora font-22 lineh-17 weight-500 margin-b24 color-17"
                        data-aos="fade-left"
                        data-aos-duration={1000}
                      >
                        Real-Time Clinical Documentation Assessment for Enhanced
                        Healthcare Coding.
                      </h1>
                      <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b24 colorp">
                        Cogent AI, a Provider Assistant tool, conducts real-time
                        concurrent assessment of clinical documentation within
                        EHR systems, swiftly identifying coding and
                        documentation deficiencies during patient encounters. It
                        evaluates the severity of each patient's condition,
                        aligns clinical documentation with M.E.A.T. criteria for
                        HCC codes, and enhances efficiency and compliance in
                        healthcare coding workflows.
                      </p>
                      <p className="about-pera2 font-ks font-16 lineh-26 weight-500 colorp">
                        By ensuring accuracy in documentation, Cogent AI
                        significantly enhances efficiency and compliance in
                        healthcare coding workflows, reducing the likelihood of
                        coding errors and improving overall documentation
                        quality. This not only benefits healthcare providers by
                        saving time and resources but also ensures that patients
                        receive the appropriate level of care and that
                        healthcare organizations are reimbursed accurately for
                        the services they provide.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="servicebenefites11-section-area section1-padding5 ">
            <div className="container">
              <div className="row align-items-center">
                <div
                  className="col-lg-5"
                  data-aos="fade-left"
                  data-aos-duration={800}
                  data-aos-easing="linear"
                >
                  <span className="font-outfit font-16 lineh-16 weight-500 color-h11 aropaln2 d-inline-block margin-b24">
                   
                    Benefits
                  </span>
                  <h1
                    className="font-outfit font-40 lineh-52 weight-600 color text-capitalize margin-b20"
                    data-aos="fade-right"
                    data-aos-duration={1000}
                    data-aos-easing="linear"
                    style={{color:"black"}}
                  >
                    Utilizing Technology for Efficient HCC Inspection
                  </h1>
                  <p className="font-outfit font-16 lineh-26 weight-400 color-21 margin-b" style={{color:"gray"}}>
                   Efficient HCC code inspection. AI, OCR, and NLP simplify chart validation, reducing complexity and time spent. Access a searchable database for past inspections. Automate chart validation for precision.

                  </p>
                  <p className="font-outfit font-16 lineh-26 weight-400 color-21">
                    Our dedicated team of experienced to immigration experts is
                    here to guide in so you through every step of the process.
                  </p>
                  <Link
                    href="/servicemiddle"
                    className="font-outfit font-16 lineh-16 weight-700 color themebtn11 d-inline-block margin-t32"
                  >
                    Immigration Guidance
                  </Link>
                </div>
                <div className="col-lg-7">
                  <div className="immigritation-listarea">
                    <div className="column">
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={800}
                      >
                        <div className="immigrationarea immigrationarea2">
                          <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >
<div style={{display:"flex",flexDirection:"row"}}>

                         <div>   <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                       <div>     Minimize the time span of HCC code inspection in the
                            patient’s chart.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1000}
                      >
                        <div className="immigrationarea immigrationarea2">
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >

<div style={{display:"flex",flexDirection:"row"}}>
                          <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                          <div>  Tackle coding complexities with precision, leveraging OCR, AI,ML, and NLP.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1200}
                      >
                        <div className="immigrationarea immigrationarea2">
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          > <div style={{display:"flex",flexDirection:"row"}}>
                          
                          <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                           <div> Provides a searchable database of all past inspections.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1400}
                      >
                        <div className="immigrationarea immigrationarea2">
                          
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >
                          <div style={{display:"flex",flexDirection:"row"}}>
                        <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                          <div>  Provides an automated platform for the coders to validate the patient’s charts.</div>
                          </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <img
              src="/assets/images/elementor/elementor77.png"
              alt=""
              className="elementors77"
            />
          </div> */}

          {/* <div className="servicebenefites11-section-area  ">
            <div className="container">
            <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{marginTop:"30px"}}
            >
              <div className="case-study-header text-center margin-b60">
                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span>
                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                Why Choose Cogent AI
                </h1>
              </div>
            </div>
          </div>
              <div className="row align-items-center"  style={{marginBottom:'70px'}}>
              <div className="work11-header text-center margin-b60">
                          
                               
                                <h1 className="font-outfit font-40 lineh-52 weight-600 colorhp11 text-capitalize"> Why Choose Cogent AI</h1>
                            </div>
                <div
                  className="col-lg-5"
                  data-aos="fade-left"
                  data-aos-duration={800}
                  data-aos-easing="linear"
                >
                    <span className="font-outfit font-16 lineh-16 weight-500 color-h11 aropaln2 d-inline-block margin-b24" style={{color:'#0D1FCF'}}>
                   
                   Benefits
                 </span>
                  <h1
                    className="font-outfit font-40 lineh-52 weight-600 color text-capitalize margin-b20"
                    data-aos="fade-right"
                    data-aos-duration={1000}
                    data-aos-easing="linear"
                    style={{color:"black"}}
                  >
                    Utilizing Technology for Efficient HCC Inspection
                  </h1>
                  <p className="font-outfit font-16 lineh-26 weight-400 color-21 margin-b" style={{color:"gray"}}>
                   Efficient HCC code inspection. AI, OCR, and NLP simplify chart validation, reducing complexity and time spent. Access a searchable database for past inspections. Automate chart validation for precision.

                  </p>
                  <p className="font-outfit font-16 lineh-26 weight-400 color-21">
                    Our dedicated team of experienced to immigration experts is
                    here to guide in so you through every step of the process.
                  </p>
                  <Link
                    href="/servicemiddle"
                    className="font-outfit font-16 lineh-16 weight-700 color themebtn11 d-inline-block margin-t32"
                  >
                    Immigration Guidance
                  </Link>
                </div>
                <div className="col-lg-7">
                  <div className="immigritation-listarea">
                    <div className="column">
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={800}
                      >
                        <div className="immigrationarea immigrationarea2">
                          <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >
<div style={{display:"flex",flexDirection:"row"}}>

                         <div>   <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                       <div>     Minimize the time span of HCC code inspection in the
                            patient’s chart.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1000}
                      >
                        <div className="immigrationarea immigrationarea2">
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >

<div style={{display:"flex",flexDirection:"row"}}>
                          <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                          <div>  Tackle coding complexities with precision, leveraging OCR, AI,ML, and NLP.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1200}
                      >
                        <div className="immigrationarea immigrationarea2">
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          > <div style={{display:"flex",flexDirection:"row"}}>
                          
                          <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                           <div> Provides a searchable database of all past inspections.</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6"
                        data-aos="zoom-in"
                        data-aos-duration={1400}
                      >
                        <div className="immigrationarea immigrationarea2">
                          
                        <div
                            className="font-16 font-outfit lineh-16 weight-600 color ts"
                            style={{color:"black"}}
                          >
                          <div style={{display:"flex",flexDirection:"row"}}>
                        <div>  <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                          <div>  Provides an automated platform for the coders to validate the patient’s charts.</div>
                          </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <img
              src="/assets/images/elementor/elementor77.png"
              alt=""
              className="elementors77"
            />
          </div> */}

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
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Why Choose Cogent AI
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
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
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
                          Utilizing Technology for Efficient HCC Inspection:
                        </b>
                        Efficient HCC code inspection. AI, OCR, and NLP simplify
                        chart validation, reducing complexity and time spent.
                        Access a searchable database for past inspections.
                        Automate chart validation for precision.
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
                      <img src="/assets/images/cogentai/time-span.svg" alt="" />
                    </div>
                    {/* <div className="work-border keyframe5">
                                </div> */}
                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        1
                      </h1>
                    </div>
                    <div className="work-textarea " style={{ height: "143px" }}>
                      <img
                        src="/assets/images/cogentai/Polygon25.png"
                        alt=""
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts  hoverbenifit"
                        style={{ fontSize: "15px", marginBottom: "0px" }}
                      >
                        {" "}
                        Minimize the time span of HCC code inspection in the
                        patient’s charts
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
                        src="/assets/images/cogentai/tackle-coding-complexities.svg"
                        alt=""
                      />
                    </div>
                    {/* <div className="work-border keyframe5">
                                </div> */}
                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        2
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        src="/assets/images/cogentai/Polygon24.png"
                        alt=""
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "15px", marginBottom: "0px" }}
                      >
                        {" "}
                        Tackle coding complexities with precision, leveraging
                        OCR, AI, ML and NLP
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
                      <img src="/assets/images/cogentai/validate-patients-charts.svg" alt="" />
                    </div>
                    {/* <div className="work-border keyframe5">
                                </div> */}
                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        3
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        src="/assets/images/cogentai/Polygon21.png"
                        alt=""
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "14px", marginBottom: "0px" }}
                      >
                        {" "}
                        Provides an automated platform for the coders to
                        validate the patient’s charts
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
                        src="/assets/images/cogentai/past-inspections-database.svg"
                        alt=""
                        style={{
                          paddingLeft: "6px",
                          paddingBottom: "6px",
                          width: "58px",
                        }}
                      />
                    </div>
                    {/* <div className="work-border keyframe5">
                                </div> */}
                    <div className="points">
                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">
                        4
                      </h1>
                    </div>
                    <div className="work-textarea" style={{ height: "143px" }}>
                      <img
                        src="/assets/images/cogentai/Polygon22.png"
                        alt=""
                        className="plygon1 ts"
                      />

                      <p
                        className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"
                        style={{ fontSize: "15px", marginBottom: "0px" }}
                      >
                        Provides a searchable database of all past inspections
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
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      How does Cogent AI functions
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
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                    <p
                      className="font-outfit  lineh-52 color-17"
                      style={{
                        fontSize: "20px",
                      }}
                    >
                      <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">
                        {" "}
                        Pioneering healthcare services through the
                        implementation of advanced data collection methodologies
                        to accurately diagnose patients, customize care
                        interventions, and adjust risk factors, thus ensuring
                        the provision of personalized and effective treatment
                        solutions.
                      </p>
                    </p>
                  </div>
                </div>
              </div>
              {/* <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center margin-b60" style={{marginBottom:'61px'}}>
                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span>
                <p className="font-outfit  lineh-52 color-17" 
                style={{
                  fontSize:'20px'
                }}>
                The finest means to facilitate in-house technology application
                </p>
              </div>
            </div>
          </div> */}
              <div className="row">
                <div
                  className="col-lg-3 col-md-6 horizintal-view"
                  data-aos="fade-up"
                  data-aos-duration={800}
                >
                  <div className="teamconnection-area">
                    {/* <img
                      src="/assets/images/icons/teamconnection1.svg"
                      alt=""
                    />
                    <div className="teamconnection-text">
                      <h1 className="font-38 font-lora lineh-38 color weight-600 margin-b"><CounterUp count={1023} /></h1>
                      <p className="font-nunito font-18 lineh-18 color-27 ">
                        Enhanced risk adjustment precision
                      </p>
                    </div> */}
                    <img
                      src="/assets/images/cogentai/risk-adjusment-precision.gif"
                      alt=""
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
                    {/* <img src="/assets/images/icons/briefcase1.png" alt="" />
                    <div className="teamconnection-text">
                      <h1 className="font-38 font-lora lineh-38 color weight-600 margin-b"><CounterUp count={450} /></h1>
                      <p className="font-nunito font-18 lineh-18 color-27 ">
                        {" "}
                        Accurate diagnosis documentation
                      </p>
                    </div> */}
                    <img
                      src="/assets/images/cogentai/accurate-diagnosis-documentation.gif"
                      alt=""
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
                    {/* <img src="/assets/images/icons/seller1.svg" alt="" />
                    <div className="teamconnection-text">
                      <h1 className="font-38 font-lora lineh-38 color weight-600 margin-b"><CounterUp count={30} /></h1>
                      <p className="font-nunito font-18 lineh-18 color-27 ">
                        Patient-centric care
                      </p>
                    </div> */}
                    <img
                      src="/assets/images/cogentai/patient-centric-care.gif"
                      alt=""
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
                    {/* <img
                      src="/assets/images/icons/teamconnection2.svg"
                      alt=""
                    />
                    <div className="teamconnection-text">
                      <h1 className="font-38 font-lora lineh-38 color weight-600 margin-b"><CounterUp count={45} /></h1>
                      <p className="font-nunito font-18 lineh-18 color-27 ">
                        Enhanced data acquisition process
                      </p>
                    </div> */}
                    <img
                      src="/assets/images/cogentai/data-acquision-process.gif"
                      alt=""
                      className="imghover w-100 h-100"
                      style={{}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Certificate />
          <div
            className="case-study-scetion-area "
            style={{ backgroundImage: "none" }}
          >
            {/* <img
          src="/assets/images/icons2/halfcircle.png"
          alt=""
          className="elementor-5 aniamtion-key-1"
        /> */}
            <div className="container">
              <div className="row">
                <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                  style={{ marginTop: "70px" }}
                >
                  <div className="case-study-header text-center margin-b60">
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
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
                        src="/assets/images/cogentai/Navigating-the-Benifits.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <a className="color-17">
                          Navigating the Benifits: Risk Adjustment Programs for
                          Providers in Value-Based Healthcare
                        </a>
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
                        src="/assets/images/cogentai/Decoding-Reimbursement.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <a className="color-17">
                          Decoding Reimbursement: The Crucial Role of HCC Coding
                          in Health Plans{" "}
                        </a>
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
                        src="/assets/images/cogentai/Elevating-Healthcare.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea portfolio-textarea2">
                      <h1
                        className=" weight-600 font-outfit lineh-24 color-17 margin-b14"
                        style={{ fontSize: "19px" }}
                      >
                        <a className="color-17">
                          Elevating Healthcare: 8 AI Revolution in Prospective
                          Risk Adjustment Strategies
                        </a>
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
            {/* <img
          src="/assets/images/icons2/line4.png"
          alt=""
          className="elementor-11"
        /> */}
          </div>

          {/* <Service13/> */}
          {/* <div className="servicev1-section-area section-padding5">
            <div className="container">
              <div className="row">
                <div className="col-lg-7 m-auto">
                  <div className="servicev1-textarea margin-b60 text-center">
                    <h1 className="font-40 font-lora weight-600 color-29 lineh-56 margin-b20">
                      HCC risk adjustment coding services
                    </h1>
                    <p>
                      {" "}
                      The Hierarchical Condition Category coding (HCC) process
                      plays a vital role in ensuring accurate payments for
                      health plans. HCC codes are employed by Medicare Advantage
                      plans to categorize health status using diagnostic codes
                      found in medical records. This constitutes a crucial step
                      in enhancing risk adjustment and increasing payment
                      accuracy.
                    </p>
                  </div>
                </div>
                
              </div>
              <div className="row">
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Precision HCC code detection
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Thoroughly abstracting medical records for all
                            Hierarchical Condition Category (HCC) conditions is
                            a meticulous process. It involves extracting and
                            validating relevant diagnostic codes, ensuring
                            accurate risk adjustment. Adhering to coding
                            standards and regular audits enhance payment
                            accuracy, optimizing reimbursement strategies for
                            improved patient care and financial outcomes in the
                            healthcare system.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img1.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Diligence in RAF Score
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            The RAF score is calculated by assigning different
                            weights to each HCC based on the expected cost of
                            caring for a patient with that condition. The more
                            severe or complex the condition, the higher the
                            weight assigned. The RAF score is the sum of these
                            weights. The precision of RAF scores hinges on the
                            meticulous documentation of chronic conditions that
                            align with Hierarchical Condition Categories (HCCs).
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img2.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Error Scrutiny
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Vigilant scrutiny of medical records is paramount to
                            identify missing diagnoses or potential errors.
                            Healthcare professionals meticulously cross-check
                            documentation, collaborate with providers, and
                            utilize decision support tools. Regular audits and
                            ongoing education ensure accuracy, enabling improved
                            patient care and compliance with coding standards.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-nunito font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img3.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Proactive Health Assessment
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Enciphercare Apperception is an analytics solution
                            designed to assist health plans and providers in
                            identifying critical patient health insights. Our
                            technology uncovers actionable data while also
                            assessing the performance impact of your program.
                            Enciphercare Pre-arrival is a workflow solution that
                            provides a comprehensive view of a patient's medical
                            record and identifies risk-adjustable health
                            conditions. These actionable insights are integrated
                            into clinical workflows prior to a patient
                            encounter. Enciphercare Post-arrival is an
                            EHR-integrated solution that enhances the concurrent
                            workflow by identifying high-confidence diagnoses
                            for acceptance, ensuring comprehensive diagnosis
                            capture and accurate documentation before claims
                            submission.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img4.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Estate Planning
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Our team comprises certified financial experts with
                            years of experience in diverse areas of finance.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img5.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Invesment Managment
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Our team comprises certified financial experts with
                            years of experience in diverse areas of finance.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img6.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Regulatory Consulting
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Our team comprises certified financial experts with
                            years of experience in diverse areas of finance.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img7.png"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6">
                  <div className="service3-boxarea margin-b30 bgservice2">
                    <div className="row">
                      <div className="col-lg-6 ">
                        <div className="service3-text2">
                          <Link href="/servicemiddle">
                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">
                              Real Estate Consulting
                            </h1>
                          </Link>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30">
                            Our team comprises certified financial experts with
                            years of experience in diverse areas of finance.
                          </p>
                          <Link
                            href="/servicemiddle"
                            className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2"
                          >
                            Learn More{" "}
                            <span>
                              <i className="fa-solid fa-arrow-right-long" />
                            </span>
                          </Link>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="service3-imag1">
                          <img
                            src="/assets/images/sectionimg/servicev1img8.png"
                            alt=""
                          />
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
                          <Link
                            className="page-link"
                            href="#"
                            aria-label="Previous"
                          >
                            <span aria-hidden="true">«</span>
                          </Link>
                        </li>
                        <li className="page-item pagecolor">
                          <Link className="page-link" href="#">
                            1
                          </Link>
                        </li>
                        <li className="page-item">
                          <Link className="page-link" href="#">
                            2
                          </Link>
                        </li>
                        <li className="page-item">
                          <Link className="page-link" href="#">
                            3
                          </Link>
                        </li>
                        <li className="page-item">
                          <Link className="page-link" href="#">
                            ...
                          </Link>
                        </li>
                        <li className="page-item">
                          <Link className="page-link" href="#">
                            12
                          </Link>
                        </li>
                        <li className="page-item">
                          <Link
                            className="page-link"
                            href="#"
                            aria-label="Next"
                          >
                            <span aria-hidden="true">»</span>
                          </Link>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          {/*===== SERVCEV2 END=======*/}
          {/*===== CTA STARST=======*/}

          <div>
            <div>
              {/* <div className="contcatinner2-scetio-area section-padding5">
           
          </div> */}
              {/*===== CONTACT  END=======*/}
              {/*===== FAQ STARTS=======*/}
              {/* <div className="faq-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="faq-textarea margin-b60">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">Frequently Asked Questions</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="accordian-area accourbutton">
                                        <div className="accordion accordian4" id="accordionExample">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(1)}>
                                                            <button className={isActive.key == 1 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                                What types of consulting services do you offer?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" className={isActive.key == 1 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-22 ">Our consulting process involves four key steps: Discovery, Strategy, Implementation, and Sustainment. We start by understanding your challenges and goals, then craft a customized strategy.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(2)}>
                                                            <button className={isActive.key == 2 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                                How does your consulting process work?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseTwo" className={isActive.key == 2 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Our consulting process involves four key steps: Discovery, Strategy, Implementation, and Sustainment. We start by understanding your challenges and goals, then craft a customized strategy.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(3)}>
                                                            <button className={isActive.key == 3 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                                What industries do you specialize in?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseThree" className={isActive.key == 3 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Our consulting process involves four key steps: Discovery, Strategy, Implementation, and Sustainment. We start by understanding your challenges and goals, then craft a customized strategy.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item m-0 bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(4)}>
                                                            <button className={isActive.key == 4 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                                What sets your consulting firm apart from others?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseFour" className={isActive.key == 4 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Our consulting process involves four key steps: Discovery, Strategy, Implementation, and Sustainment. We start by understanding your challenges and goals, then craft a customized strategy.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="accordian-area accourbutton">
                                                        <div className="accordion accordian4">
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(5)}>
                                                                    <button className={isActive.key == 5 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="true" aria-controls="collapseFive">
                                                                        What can I expect during an initial consultation?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseFive" className={isActive.key == 5 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-22 ">Yes, we offer expertise in talent acquisition and team building to your strategies. We understand that a strong team is essential for business success and can provide guidance on hiring the right talent </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(6)}>
                                                                    <button className={isActive.key == 6 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                                                        What is the first step in your consulting ?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSix" className={isActive.key == 6 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Yes, we offer expertise in talent acquisition and team building to your strategies. We understand that a strong team is essential for business success and can provide guidance on hiring the right talent </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(7)}>
                                                                    <button className={isActive.key == 7 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                                        Consulting services help with crisis management?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSeven" className={isActive.key == 7 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Yes, we offer expertise in talent acquisition and team building to your strategies. We understand that a strong team is essential for business success and can provide guidance on hiring the right talent </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item m-0 bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(8)}>
                                                                    <button className={isActive.key == 8 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                                        Data and analytics play your consulting approach?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseEight" className={isActive.key == 8 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Yes, we offer expertise in talent acquisition and team building to your strategies. We understand that a strong team is essential for business success and can provide guidance on hiring the right talent </p>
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
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor25" />
                    </div> */}
              {/*===== FAQ END=======*/}
              {/*===== CTA STARST=======*/}
              {/* <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Get expert Law advice on criminal strategies</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">We believe that informed clients make better Law decisions. As part of our service, we'll provide educational resources and workshops to help.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact1" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">
                                            Get Law Advice
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                        <Link href="/contact2" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">
                                            Contact Us
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div> */}
            </div>
          </div>

          <div
            className="contact2-section-area "
            style={{ paddingTop: "70px" }}
          >
            <img
              src="/assets/images/icons2/halfcircle.png"
              alt=""
              className="elementor14 aniamtion-key-1"
            />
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
                                    maxlength="20"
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
                                    {/* <span className="ml-10">
                                      <i className="fa-solid fa-arrow-right-long" />
                                    </span> */}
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
                                alt=""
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
                                alt=""
                              />
                            </div>
                            <div className="contact-location">
                              <h1 className="font-20 font-lora lineh-24 color weight-600 margin-b">
                                Call or text
                              </h1>
                              <p className="font-ks font-16 lineh-26 color weight-400 ">
                                <a className="color">+1 (302) 956-4566</a>
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="contact-padding margin-t ">
                          <div className="contact2-auhtor-section contacrtblogbg">
                            <div className="clock-area">
                              <img
                                src="assets/images/icons/email3.svg"
                                alt=""
                              />
                            </div>
                            <div className="contact-location">
                              <h1 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                                Email us today
                              </h1>
                              <p className="font-ks font-16 lineh-26 color-30 weight-400 ">
                                <a className="color-17">
                                  contact@encipherhealth.com
                                </a>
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
            <img
              src="/assets/images/icons2/line1(1).png"
              className="elementor13"
              alt=""
            />
          </div>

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
          <Cta3 />
          <div
            className="events_main_container  case-study-scetion-area "
            style={{
              display: "flex",
              justifyContent: "center",
              backgroundImage: "none",
            }}
          >
            {/* <div className="container"> */}

            {/* </div> */}
            {/* <img
          src="/assets/images/elementor/elementor13.png"
          alt=""
          className="elementor-13"
        /> */}
          </div>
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
