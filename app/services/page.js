"use client";
import { useEffect, useState } from "react";
import { Carousel } from "antd";
import { servicemassage } from "../ApiService/apiservice";
import Link from "next/link";
import ScheduleEvents from "@/app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";
import { Form, Input, Select, Button } from "antd";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import DOMPurify from "dompurify";
import {
  BackwardOutlined,
  ForwardOutlined,
  LeftCircleFilled,
  LeftCircleOutlined,
  RightCircleFilled,
  RightCircleOutlined,
} from "@ant-design/icons";
import FaQuestion from "@/components/sections/faq";
import Testimonial6 from "@/components/sections/Testimonial6";
import ContactFormDesign from "../contactFormDesign/page";
import PhoneInput from "react-phone-input-2";
// import { metadata } from "./metadata";


const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});

const OPTIONS = [
  "MIPS",
  "AR Analysis",
  "HEDIS Reporting",
  "Remote Patient Monitoring",
  "Chronic Care Management",
  "Interventional Radiology",
  "Predictive Risk Analysis",
  "Multi-Specialty Coding",
  "Denial Management",
  "Clinical Annotations of medical records",
  "Closure of care gaps through AI/ML tools",
  "Increasing Physician Revenue through CDI implementation",
  "Risk Adjustment Coding: For Physicians",
  "RADV Audits both Medicare and commercial payers",
];
const contentStyle = {
  height: "160px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};

export const metadata2 = {
  title: "SERVICES TITLE ",
  description: "SERVICES DESC.",
};
export default function Home() {
  const [selectedItems, setSelectedItems] = useState([]);
  const [value, setValue] = useState(1);

  const [form] = Form.useForm();

  // const onFinish = (values) => {
  //   console.log("Form values:", values);
  // };
  const sanitizeInput = (input) => {
    const clean = DOMPurify.sanitize(input);
    if (clean !== input) {
      return Promise.reject(new Error("Input cannot contain HTML tags."));
    }
    return Promise.resolve();
  };
  const onFinish = async (values) => {
    setBtnTitle("Loading...");

    // Replace inputValue with values from the form submission
    const result = await servicemassage(values);

    if (result?.status === 200) {
      setToasterOpen(true);
      setToasterCondition("SUCCESS");
      setToasterMessage("Send Message Successfully");
    } else {
      setToasterOpen(true);
      setToasterCondition("FAILURE");
      setToasterMessage("Send Message Failed");
    }
  };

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

  const [suberror, setSuberror] = useState(false);
  const [btnTitle, setBtnTitle] = useState("Submit");
  const [phone, setPhone] = useState("");

  const handilservice = (selectedItems) => {
    setSuberror(false);
    setSelectedItems(selectedItems); // Update selectedItems state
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

    if (selectedItems === null || selectedItems.length === 0) {
      formValid = false;
      setSuberror(true);
    }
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
      const result = await servicemassage(inputValue, selectedItems);
      if (result?.status == 200) {
        setInputValue({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          message: "",
        });
        setSelectedItems([]);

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
    setErrors(newErrors);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenMobile, setIsModalOpenMobile] = useState(false);

  const handleClick = (value) => {
    setValue(value);
  };

  // const handleIncrement = () => {
  //   setValue(value + 1);
  // };

  // const handleDecrement = () => {
  //   setValue(value - 1);
  // };
  const handleIncrement = () => {
    setValue((prevValue) => (prevValue >= 4 ? 1 : prevValue + 1));
  };

  const handleDecrement = () => {
    setValue((prevValue) => (prevValue <= 1 ? 4 : prevValue - 1));
  };
  useEffect(() => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const encodedParams = urlParams.get("params");
    if (encodedParams == "scheduledemo") {
      if (window.innerWidth < 1200) {
        setIsModalOpenMobile(true);
      } else {
        setIsModalOpen(true);
      }
    }
  }, []);

  const handleChange2 = (value) => {
    setPhone(value);
  };
  useEffect(() => {
    document.title = metadata2.title;
  }, []);


  return (
    <>
      <Head>
      <title>{metadata2.title}</title>
      <meta name="description" content={`${metadata2.description}`} />
        <link rel="canonical" href="https://encipherhealth.com/services" />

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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Services">
        <div className="works11-section-area " style={{ padding: "70px 0px" }}>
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
                  <h2 className="font-outfit font-44 weight-600 lineh-52 color-17">
                    Healthcare Optimization Services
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
                <div className="case-study-header text-center ">
                  <p
                    className="font-outfit  lineh-52 color-17"
                    style={{
                      fontSize: "20px",
                    }}
                  >
                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">
                      {" "}
                      Streamlining Healthcare Processes: From Retrospective to
                      Prospective Reviews, RADV Audits, and Specialty Surgical
                      Services to Remote Patient Monitoring and Revenue Cycle
                      Management.
                    </p>
                  </p>
                </div>
              </div>
            </div>

            <div className="curoselCard">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div className="leftarrow">
                  <LeftCircleFilled
                    style={{ fontSize: "20px" }}
                    onClick={() => {
                      handleDecrement();
                    }}
                    // disabled={value <= 1 ? true : false}
                  />
                </div>
                <div
                  // style={{
                  //   position: "relative",
                  //   top: "220px",
                  //   zIndex: "1000",
                  //   left: "20px",
                  // }}
                  className="rightarrow "
                >
                  {" "}
                  <RightCircleFilled
                    style={{ fontSize: "20px" }}
                    onClick={() => {
                      handleIncrement();
                    }}
                    // disabled={value >= 4 ? true : false}
                  />
                </div>
              </div>
              {value === 1 && (
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(1);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea "
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === "one" ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-20 lineh-26 weight-500 colorhp12 ts  hoverbenifit margin-b20"
                        style={{
                          fontSize: "22px",
                          marginBottom: "0px",
                          color: value === "one" ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Risk Adjustment Coding
                      </h2>

                      <div
                        className="service-vectorarea servicevector     ts"
                        style={{
                          backgroundColor: value === 1 ? "#002147" : "white",
                        }}
                      >
                        {value === 1 ? (
                          <img
                            src="/assets/images/services/crisis-management.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/crisis-management-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              )}
              {value === 2 && (
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(2);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === "two" ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "22px",
                          marginBottom: "0px",
                          color: value === "two" ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Multi-Specialty Coding
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 2 ? "#002147" : "white",
                        }}
                      >
                        {value === 2 ? (
                          <img
                            src="/assets/images/services/Multi-Specialty-Coding.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="  /assets/images/services/Multi-Specialty-Coding-color.svg "
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              )}
              {value === 3 && (
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(3);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor:
                          value === "three" ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "22px",
                          marginBottom: "0px",
                          color: value === "three" ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Value Added Services
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 3 ? "#002147" : "white",
                        }}
                      >
                        {value === 3 ? (
                          <img
                            src="
                            /assets/images/services/Value-Added-Services.svg
                            
                           "
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/Value-Added-Services-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              )}
              {value === 4 && (
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1400}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(4);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === "four" ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "22px",
                          marginBottom: "0px",
                          color: value === "four" ? "white" : "#002147",
                        }}
                      >
                        Revenue Cycle Management
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 4 ? "#002147" : "white",
                        }}
                      >
                        {value === 4 ? (
                          <img
                            src="
                            /assets/images/services/Revenue-Cycle-Management.svg
                            
                            "
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/Revenue-Cycle-Management-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              )}
            </div>

            <div className="nocurosel">
              <div
                className="row "
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(1);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea "
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === 1 ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-20 lineh-26 weight-500 colorhp12 ts  hoverbenifit margin-b20"
                        style={{
                          fontSize: "25px",
                          marginBottom: "0px",
                          color: value === 1 ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Risk Adjustment Coding
                      </h2>

                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 1 ? "white" : "#002147",
                        }}
                      >
                        {value === 1 ? (
                          <img
                            src="/assets/images/services/crisis-management-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/crisis-management.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>

                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(2);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === 2 ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "25px",
                          marginBottom: "0px",
                          color: value === 2 ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Multi-Specialty Coding
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 2 ? "white" : "#002147",
                        }}
                      >
                        {value === 2 ? (
                          <img
                            src="/assets/images/services/Multi-Specialty-Coding-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/Multi-Specialty-Coding.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(3);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === 3 ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "25px",
                          marginBottom: "0px",
                          color: value === 3 ? "white" : "#002147",
                        }}
                      >
                        {" "}
                        Value Added Services
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 3 ? "white" : "#002147",
                        }}
                      >
                        {value === 3 ? (
                          <img
                            src="/assets/images/services/Value-Added-Services-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/Value-Added-Services.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
                <a
                  // href="#hcc-services"
                  className="col-lg-3 col-md-5"
                  data-aos="fade-up"
                  data-aos-duration={1400}
                  data-aos-easing="linear"
                  onClick={() => {
                    handleClick(4);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <div className="work-iimigrationarea workimmigration backhav5 text-center">
                    <div
                      className="work-textarea"
                      style={{
                        height: "117px",
                        padding: "0px",
                        display: "flex",
                        justifyContent: "center",
                        backgroundColor: value === 4 ? "#0c104c" : "white",
                      }}
                    >
                      <h2
                        className="font-outfit font-16 lineh-26 weight-500 colorhp12 ts"
                        style={{
                          fontSize: "25px",
                          marginBottom: "0px",
                          color: value === 4 ? "white" : "#002147",
                        }}
                      >
                        Revenue Cycle Management
                      </h2>
                      <div
                        className="service-vectorarea servicevector ts"
                        style={{
                          backgroundColor: value === 4 ? "white" : "#002147",
                        }}
                      >
                        {value === 4 ? (
                          <img
                            src="/assets/images/services/Revenue-Cycle-Management-color.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        ) : (
                          <img
                            src="/assets/images/services/Revenue-Cycle-Management.svg"
                            alt="noImage"
                            className="ts"
                            height={40}
                            width={40}
                            style={{
                              marginTop: "8px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <div
                style={{
                  position: "relative",
                  top: "-13px",
                  left:
                    value === 1
                      ? "11%"
                      : value === 2
                      ? "37%"
                      : value === 3
                      ? " 62%"
                      : " 87%",
                }}
                className="uparrowsvg"
              >
                <img src="/assets/images/services/downarrow.svg" alt="image" />
              </div>
              <div
                style={{
                  boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                  borderRadius: "20px",
                  padding: "6px 0",
                }}

                // id="hcc-services"
              >
                {value === 1 && (
                  <div
                    // id="hcc-services"
                    className="about3-section-area s"
                    style={{ marginBottom: "40px", marginTop: "40px" }}
                  >
                    <div className="container">
                      <div className="row align-items">
                        <div
                          className="col-lg-6"
                          data-aos="fade-right"
                          data-aos-duration={1000}
                        >
                          <div className="about-3-images">
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Risk Adjustment Coding
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                <a
                                  href="blog/risk-adjustment-programs-for-providers-in-value-based-healthcare"
                                  style={{ color: "rgb(39, 54, 255)" }}
                                >
                                  Risk Adjustment Coding
                                </a>{" "}
                                and RADV Audits are integral for precise patient
                                documentation, revenue optimization, and
                                compliance risk reduction. They guarantee
                                Medicare Advantage data precision, minimizing
                                overpayments and ensuring adherence to CMS
                                standards, thus enhancing healthcare quality.
                              </p>
                              <div
                                className="about-3-afterbefore"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                              >
                                <p className="font-nunito font-16 lineh-26 color-ni weight-600 solutionmarging">
                                  Encipher Health offers crucial Risk Adjustment
                                  Coding and RADV Audit services for accurate
                                  documentation, revenue optimization, and
                                  compliance risk mitigation.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-textarea">
                            <span
                              className="font-outfit font-16 lineh-16 weight-500  aropaln22 d-inline-block "
                              style={{ color: "white" }}
                            >
                              Sub Type
                            </span>

                            <div className="about3-listarea">
                              <div className="row">
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list margin-t32 margin-b12">
                                    <ul>
                                      <li className="mb-2">
                                        <FontAwesomeIcon
                                          icon={faCircleCheck}
                                          style={{
                                            marginRight: "8px",
                                            color: "rgb(39, 54, 255)",
                                          }}
                                        />
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Retrospective Reviews
                                        </span>
                                      </li>
                                      <li>
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Prospective Reviews
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list  subtypechhange">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Concurrent Reviews
                                        </span>
                                      </li>
                                      <li>
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          RADV Audits
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Link
                              href="#form_details"
                              className="font-16 lineh-16 font-nunit weight-700 color unlock-btn"
                            >
                              Inquire Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {value === 2 && (
                  <div
                    className="about3-section-area "
                    style={{ marginBottom: "40px", marginTop: "40px" }}
                  >
                    <div className="container">
                      <div className="row align-items">
                        <div
                          className="col-lg-6"
                          data-aos="fade-right"
                          data-aos-duration={1000}
                        >
                          <div className="about-3-images">
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Multi-Specialty Coding
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                <a
                                  href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
                                  style={{ color: "rgb(39, 54, 255)" }}
                                >
                                  Multi-Specialty Coding
                                </a>{" "}
                                guarantees precise medical code allocation for a
                                wide range of medical procedures across diverse
                                specialties such as E/M and General Surgery.
                                This ensures accuracy and compliance in
                                documenting various medical services.
                              </p>
                              <div
                                className="about-3-afterbefore"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                              >
                                <p className="font-nunito font-16 lineh-26 color-ni weight-600 solutionmarging">
                                  Encipher Health ensures precise medical code
                                  allocation across various specialties like E/M
                                  and General Surgery, guaranteeing accuracy and
                                  compliance in documenting medical services.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-textarea">
                            <span
                              className="font-outfit font-16 lineh-16 weight-500  aropaln22 d-inline-block "
                              style={{ color: "white" }}
                            >
                              Sub Type
                            </span>

                            <div className="about3-listarea">
                              <div className="row">
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list margin-t32">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          E/M (IP/OP)
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Gastroenterology Surgery
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Anesthesia
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Orthopedic Surgery
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Radiology
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          SDS
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list subtypechhange">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          ED Professional & Facility
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Pediatric
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Cardiology Surgery
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Vascular Surgery
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Pulmonology Surgery
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Link
                              href="#form_details"
                              className="font-16 lineh-16 font-nunit weight-700 color unlock-btn"
                            >
                              Inquire Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {value === 3 && (
                  <div
                    // id="hcc-services"
                    className="about3-section-area "
                    style={{ marginBottom: "40px", marginTop: "40px" }}
                  >
                    <div className="container">
                      <div className="row align-items">
                        <div
                          className="col-lg-6"
                          data-aos="fade-right"
                          data-aos-duration={1000}
                        >
                          <div className="about-3-images">
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Value Added Services
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                Utilizing data for forecasting future events,{" "}
                                <a
                                  href="/blog/ai-powered-precision-the-modern-approach-to-medical-coding-and-billing"
                                  style={{ color: "rgb(39, 54, 255)" }}
                                >
                                  Value-added service
                                </a>{" "}
                                aids in risk mitigation and informed
                                decision-making. Remote Patient Monitoring (RPM)
                                technology allows healthcare providers to
                                remotely monitor patients, enhancing care and
                                decreasing clinic visits. Chronic Care
                                Management (CCM) organizes care, plans, and
                                administers medications to improve outcomes for
                                chronic patients.
                              </p>
                              <div
                                className="about-3-afterbefore"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                              >
                                <p className="font-nunito font-16 lineh-26 color-ni weight-600 solutionmarging">
                                  Encipher Health employs Value-based service,
                                  Remote Patient Monitoring (RPM), and Chronic
                                  Care Management (CCM) for improved healthcare
                                  outcomes
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-textarea">
                            <span
                              className="font-outfit font-16 lineh-16 weight-500  aropaln22 d-inline-block "
                              style={{ color: "white" }}
                            >
                              Sub Type
                            </span>

                            <div className="about3-listarea">
                              <div className="row">
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list margin-t32 margin-b12">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Remote Patient Monitoring
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Chronic Care Management
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list subtypechhange">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Principle Care Management
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Annual Wellness Visit
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Link
                              href="#form_details"
                              className="font-16 lineh-16 font-nunit weight-700 color unlock-btn"
                            >
                              Inquire Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {value === 4 && (
                  <div
                    className="about3-section-area "
                    style={{ marginBottom: "40px", marginTop: "40px" }}
                  >
                    <div className="container">
                      <div className="row align-items">
                        <div
                          className="col-lg-6"
                          data-aos="fade-right"
                          data-aos-duration={1000}
                        >
                          <div className="about-3-images">
                            <div>
                              <h2
                                className="font-lora  lineh-42 weight-500 color-h7 margin-b10"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                                style={{ color: "black" }}
                              >
                                Revenue Cycle Management
                              </h2>
                              <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                                <a
                                  href="/blog/ai-advancements-in-revenue-cycle-management"
                                  style={{ color: "rgb(39, 54, 255)" }}
                                >
                                  Revenue cycle management
                                </a>{" "}
                                involves managing the financial aspects of
                                healthcare, including patient registration,
                                insurance verification, claims processing,
                                payment collection, and analysis. Its goal is to
                                optimize revenue generation, ensure financial
                                stability, and improve the overall efficiency of
                                healthcare providers.
                              </p>
                              <div
                                className="about-3-afterbefore"
                                data-aos="fade-left"
                                data-aos-duration={1200}
                              >
                                <p className="font-nunito font-16 lineh-26 color-ni weight-600 solutionmarging">
                                  Encipher Health offers crucial Risk Adjustment
                                  Coding and RADV Audit services for accurate
                                  documentation, revenue optimization, and
                                  compliance risk mitigation.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          data-aos="fade-left"
                          data-aos-duration={1000}
                        >
                          <div className="about3-textarea">
                            <span
                              className="font-outfit font-16 lineh-16 weight-500  aropaln22 d-inline-block "
                              style={{ color: "white" }}
                            >
                              Sub Type
                            </span>

                            <div className="about3-listarea">
                              <div className="row">
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list margin-t32">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Patient Pre-registration
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Insurance Verification
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Patient Registration
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Charge Capture
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Claim Submission
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Claim Adjudication
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Compliance and Auditing
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div
                                  className="col-lg-6"
                                  data-aos="fade-left"
                                  data-aos-duration={1000}
                                >
                                  <div className="about3-author-list subtypechhange">
                                    <ul>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Payment Posting
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Denial Management
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <div style={{ display: "flex" }}>
                                          <div>
                                            <span className="">
                                              <FontAwesomeIcon
                                                icon={faCircleCheck}
                                                style={{
                                                  marginRight: "8px",
                                                  color: "rgb(39, 54, 255)",
                                                }}
                                              />
                                            </span>
                                          </div>
                                          <div>
                                            {" "}
                                            <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                              Accounts Receivable Follow-up
                                            </span>
                                          </div>
                                        </div>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Patient Statement Processing
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Patient Payment Collection
                                        </span>
                                      </li>
                                      <li className="mb-2">
                                        <span className="">
                                          <FontAwesomeIcon
                                            icon={faCircleCheck}
                                            style={{
                                              marginRight: "8px",
                                              color: "rgb(39, 54, 255)",
                                            }}
                                          />
                                        </span>
                                        <span className="freedom font-nunito font-16 lineh-16 color-ni weight-600">
                                          Revenue Analysis
                                          {/* and Reporting */}
                                        </span>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Link
                              href="#form_details"
                              className="font-16 lineh-16 font-nunit weight-700 color unlock-btn"
                            >
                              Inquire Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <FaQuestion />
        <Testimonial6 />

        <div
          id="form_details"
          className="contact2-section-area section-padding5"
        >
          <img
            src="/assets/images/icons2/halfcircle.png"
            alt="noImage"
            className="elementor14 aniamtion-key-1"
          />
          <div className="container">
            <div className="row">
              <div className="col-lg-12" style={{ marginBottom: "90px" }}>
                <div className="contact2-all-contact contact2inner">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <div className="contact2-maincontact">
                        <h2 className="font-24 font-lora lineh-24 color-29 weight-600 margin-b">
                          Send Us A Message
                        </h2>
                        <p className="font-16 font-ks lineh-26 weight-500 color-30 margin-b24">
                          Our response time is within 30 minutes during business
                          hours
                        </p>
                        <div className="contact-from-area">
                          <Form
                            form={form}
                            onFinish={onFinish}
                            layout="vertical"
                          >
                            <div className="row">
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <label style={{ marginBottom: "5px" }}>
                                    First Name
                                    <span style={{ color: "red" }}>*</span>
                                  </label>
                                  <Form.Item
                                    name="firstName"
                                    rules={[
                                      {
                                        required: true,
                                        message: "First Name is required",
                                      },
                                      {
                                        pattern: /^[a-zA-Z\s]+$/,
                                        message:
                                          "First name cannot contain special characters, numbers, or punctuation!",
                                      },
                                    ]}
                                  >
                                    <Input
                                      placeholder="First Name"
                                      suffix={
                                        <FontAwesomeIcon
                                          icon={faUser}
                                          style={{ color: "#1a237e" }}
                                        />
                                      }
                                    />
                                  </Form.Item>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <label style={{ marginBottom: "5px" }}>
                                    Last Name{" "}
                                    <span style={{ color: "red" }}>*</span>{" "}
                                  </label>
                                  <Form.Item
                                    name="lastName"
                                    rules={[
                                      {
                                        required: true,
                                        message: "Last Name is required",
                                      },
                                      {
                                        pattern: /^[a-zA-Z\s]+$/,
                                        message:
                                          "Last name cannot contain special characters, numbers, or punctuation!",
                                      },
                                    ]}
                                  >
                                    <Input
                                      placeholder="Last Name"
                                      suffix={
                                        <FontAwesomeIcon
                                          icon={faUser}
                                          style={{ color: "#1a237e" }}
                                        />
                                      }
                                    />
                                  </Form.Item>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <label style={{ marginBottom: "5px" }}>
                                    Phone{" "}
                                  </label>
                                  <Form.Item
                                    name="phone_number"
                                    rules={[
                                      {
                                        required: true,
                                        message: "Phone Number is required",
                                      },
                                      // {
                                      //   pattern: /^[0-9]{10}$/,
                                      //   message:
                                      //     "Phone number must be exactly 10 digits!",
                                      // },
                                    ]}
                                  >
                                    {/* <Input
                                      type="number"
                                      placeholder="Phone Number"
                                      maxLength={10}
                                      suffix={
                                        <FontAwesomeIcon
                                          icon={faPhone}
                                          style={{ color: "#1a237e" }}
                                        />
                                      }
                                    /> */}
                                    <PhoneInput
                                      country={"us"}
                                      value={phone}
                                      onChange={handleChange2}
                                      enableSearch={true}
                                    />
                                  </Form.Item>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <lable>
                                    Email<span style={{ color: "red" }}>*</span>{" "}
                                  </lable>
                                  <Form.Item
                                    name="email"
                                    rules={[
                                      {
                                        required: true,
                                        type: "email",
                                        message: "Please enter a valid email",
                                      },
                                      {
                                        pattern:
                                          /^[a-z0-9]+@[a-z0-9]+\.[a-z]{2,4}$/,
                                        message:
                                          "Email can only contain lowercase letters, numbers, and @",
                                      },
                                    ]}
                                  >
                                    <Input
                                      type="email"
                                      style={{ marginTop: "5px" }}
                                      placeholder="Email Address"
                                      suffix={
                                        <FontAwesomeIcon
                                          icon={faEnvelope}
                                          style={{ color: "#1a237e" }}
                                        />
                                      }
                                    />
                                  </Form.Item>
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <label style={{ marginTop: "8px" }}>
                                  Select Service
                                  <span style={{ color: "red" }}>*</span>
                                </label>
                                <div
                                  className="textarea serviceSelectDrop"
                                  style={{ marginTop: "5px" }}
                                >
                                  <Form.Item
                                    name="services"
                                    rules={[
                                      {
                                        required: true,
                                        message:
                                          "Please select at least one service",
                                      },
                                    ]}
                                  >
                                    <Select
                                      mode="multiple"
                                      allowClear
                                      placeholder="Select Service"
                                      options={OPTIONS.map((item) => ({
                                        value: item,
                                        label: item,
                                      }))}
                                    />
                                  </Form.Item>
                                </div>
                              </div>

                              <div className="col-lg-12">
                                <label style={{ marginBottom: "5px" }}>
                                  Message
                                </label>
                                <div
                                  className="textarea-wrapper"
                                  style={{ position: "relative" }}
                                >
                                  <Form.Item
                                    name="message"
                                    rules={[
                                      {
                                        required: true,
                                        message: "Please input your message!",
                                      },
                                      {
                                        pattern: /^[a-zA-Z0-9 .]*$/,
                                        message:
                                          "Message can only contain letters, numbers, spaces, and periods.",
                                      },
                                      {
                                        validator: (_, value) =>
                                          sanitizeInput(value),
                                      },
                                    ]}
                                  >
                                    <Input.TextArea
                                      placeholder="Message"
                                      autoSize={{ minRows: 4, maxRows: 5 }}
                                      rows={4}
                                      suffix={
                                        <FontAwesomeIcon
                                          icon={faMessage}
                                          style={{
                                            position: "absolute",
                                            right: "10px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#1a237e",
                                          }}
                                        />
                                      }
                                    />
                                  </Form.Item>
                                  <FontAwesomeIcon
                                    icon={faMessage}
                                    style={{
                                      position: "absolute",
                                      right: "10px", // Adjust as needed
                                      top: "50%",
                                      transform: "translateY(-50%)",
                                      color: "#1a237e",
                                    }}
                                  />
                                </div>
                              </div>

                              <div className="col-lg-12">
                                <div className="contact5-btn5 margin-t32 text-left">
                                  <Form.Item>
                                    <button
                                      type="primary"
                                      htmlType="submit"
                                      style={{
                                        background:
                                          "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                      }}
                                      className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5"
                                    >
                                      Submit
                                    </button>
                                  </Form.Item>
                                  {/* <button
                                    className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5"
                                    type="submit"
                                    style={{
                                      background:
                                        "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                    }}
                                    onClick={() => formSubmit()}
                                  >
                                    {btnTitle}
                                  </button> */}
                                </div>
                              </div>
                            </div>
                          </Form>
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
                            <h2 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                              Contact us
                            </h2>
                            <p>USA Address</p>
                            <p className="font-ks font-16 lineh-26 color-30 weight-500 margin-b20 ">
                              1007 N Orange St. 4th Floor Ste. 1382 Wilmington,
                              <br /> New Castle, DE- 19801
                            </p>
                            <p>India Address</p>
                            <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                              No 11, Ground Floor, Tek Tower, OMR, Thoraipakkam,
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
                            <h2 className="font-20 font-lora lineh-24 color weight-600 margin-b">
                              Call or text
                            </h2>
                            <p className="font-ks font-16 lineh-26 color weight-400 ">
                              <p className="color">+1 (302) 353-1211</p>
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
                            <h2 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                              Email us today
                            </h2>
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
          <img
            src="/assets/images/icons2/line1(1).png"
            className="elementor13"
            alt="noImage"
          />
        </div>
      </Layout>

      <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} />
      <ScheduleEventsMobile
        open={isModalOpenMobile}
        setOpen={setIsModalOpenMobile}
      />
    </>
  );
}

// <meta
// property="og:title"
// content="Healthcare Risk Adjustment Coding Services"
// />
// <meta
// property="og:description"
// content="Encipher Health provides vital Risk Adjustment Coding and RADV Audit services for accurate patient documentation, revenue optimization, and compliance risk mitigation."
// />
// <meta property="og:url" content="https://encipherhealth.com/services" />
