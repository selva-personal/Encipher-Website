"use client";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import { Button } from "antd";
import ScheduleEvents from "../scheduleEvents/page";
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
    first_name: '',
    last_name: '',
    // phone_number: '',
    email: '',
    message: '',
  });
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Send message Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("Submit");
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const openEventScdule = () => {
    setIsModalOpen(true);
    // window.open("https://calendly.com/encipherhealth/schedule-demo?month=2024-03", "_blank")
    // router.push("ScheduleEvents")
    
  };

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
    setErrors({
      ...errors,
      [name]: value ? '' : `*${name.replace('_', ' ')} is required`,
    });
  };

  const formSubmit =  async() => {
    let formValid = true;
    const newErrors = { ...errors };

    Object.keys(inputValue).forEach((key) => {
      if ( key !== 'phone_number' && !inputValue[key]) {
        formValid = false;
        newErrors[key] = `*${key.replace('_', ' ')} is required`;
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (key === "email" && inputValue[key]) {
        if (!emailRegex.test(inputValue[key])) {
          formValid = false;
          newErrors[key] = "*invalid email address";
        }
      }
      const clientname=/^[a-zA-Z]{1,15}[a-zA-Z0-9._%-]{0,10}/
      if (key === "first_name" && inputValue[key]) {
        if(inputValue[key].length<=20){
          if (!clientname.test(inputValue[key])) {
            formValid = false;
            newErrors[key] = "*invalid first name";
          }
        }else{
          formValid = false;  
          newErrors[key] = "*valid only 20 characters";
        }
       
      }
     
      if (key === "last_name" && inputValue[key]) {
        if(inputValue[key].length<=20){
        if (!clientname.test(inputValue[key])) {
          formValid = false;
          newErrors[key] = "*invalid last name";
        }
      }else{
        formValid = false;  
        newErrors[key] = "*valid only 20 characters";
      }
      }
      
      if (key === "phone_number" && inputValue[key]) {

        if (inputValue[key].length>20) {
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
      if (inputValue.email != "") {
        setBtnTitle("Loading...");
        let result = await sendMessagePost(inputValue);
        if (result?.status == 200) {
          setInputValue({
            first_name: "",
            last_name: "",
            email: "",
            phone_number: "",
            message: "",
          });
          setToasterOpen(true);
          setBtnTitle("Submit");
          setToasterCondition("SUCCESS");
          setToasterMessage("Send Message Sucessfully");
        } else {
          setBtnTitle("Submit");
          setToasterOpen(true);
          setToasterCondition("FAILURE");
          setToasterMessage("Send Message Failed");
        }
      }
    }

    setErrors(newErrors);
  };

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
  //       setToasterOpen(true);
  //       setBtnTitle("Submit");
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

  useEffect(() => {}, []);

  // const [isActive, setIsActive] = useState({
  //   status: false,
  //   key: "",
  // });
  // const handleClick = (key) => {
  //   if (isActive.key === key) {
  //     setIsActive({
  //       status: false,
  //     });
  //   } else {
  //     setIsActive({
  //       status: true,
  //       key,
  //     });
  //   }
  // };
  return (
    <>
    <Head>
        <title>hii</title>
        <meta
          name="description"
          content="hiii"
        />
           <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
      </Script>
      </Head>

   
      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Get in touch with us! "
      >
        <div>
          <div className="contcatinner2-scetio-area " style={{padding:'135px 0px 90px'}}>
            <div className="container">
              <div className="row ">
                <div className="events_container_contact">
                  <div
                    className="col-lg-12 events_container_2"
                    data-aos="fade-right"
                    data-aos-duration={1000}
                //  style={{border:"1px solid #1a237e"}}
                    
                  >
                  
                    <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                  style={{ marginTop: "30px" }}
                >
                  <div
                    className="case-study-header text-center "
                    style={{ marginBottom: "20px" }}
                  >
                   <h1 className="font-outfit font-26 lineh-52 color weight-600 margin-b text-capitalize events-title text-center">
                        Find us at the next conference
                      </h1>
                  </div>
                  <div
                    className="case-study-header text-center margin-b60"
                    style={{ marginBottom: "30px" }}
                  >
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                    <p className="font-outfit font-16 lineh-26  weight-500 margin-b">
                   
Experience Encipher Health, an AI-driven platform delivering accurate RAF scores, HCC codes, and billing precision. Transform coding efficiency through OCR, AI, ML, NLP, for actionable insights and precision. 

                 
                    </p>
                    <p className="font-outfit font-16 lineh-26  weight-500 events-title margin-b"><b>We're excited to meet you!</b></p>
                    <div className="cta5-auhtor6-aream events_2">
                          <div className="d-flex justify-content-center">
                            {/* <div className="events_dot_logo">
                              <img
                                src="/assets/images/events/favorite.png"
                                alt=""
                              />
                            </div> */}
                            <div>
                              <p className="font-outfit font-22 lineheight_38 weight-500 color-21 events-heading margin-b10">
                              <img
                                src="/assets/images/events/favorite.png"
                                alt=""
                                width={30}
                                style={{marginRight:"5px"}}
                              />
                                RISE National 2024
                              </p>
                              <p className="font-18 font-outfit color-events-address weight-500">
                                March 17<sup>th</sup> – 19<sup>th</sup>, 2024 &nbsp;  <span className="hypen-color-events">|</span>&nbsp; Nashville, TN, USA</p>
                            </div>
                          </div>
                        </div>
                  </div>
                </div>
                    <div className="row">
                      {/* <div className="col-lg-6 events_1">
                        <div className="d-flex justify-content-center">
                          <div className="events_dot_logo2">
                            <img
                              src="/assets/images/events/favorite.png"
                              alt=""
                            />
                          </div>
                          <div>
                            <p className="font-outfit font-22 lineheight_38 weight-500 events-heading">
                              HIMSS24
                            </p>
                            <p className="font-18 font-outfit color-events-address weight-500">
                              Booth #686, March 11<sup>th</sup> – 15<sup>th</sup>, 2024 &nbsp;{" "}
                              <span className="hypen-color-events">|</span>&nbsp; Orlando, FL, USA</p>
                          </div>
                        </div>
                      </div> */}
                      {/* <div className="col-lg-6">
                        <div className="cta5-auhtor6-aream events_2">
                          <div className="d-flex justify-content-center">
                            <div className="events_dot_logo">
                              <img
                                src="/assets/images/events/favorite.png"
                                alt=""
                              />
                            </div>
                            <div>
                              <p className="font-outfit font-22 lineheight_38 weight-500 color-21 events-heading">
                                RISE National 2024
                              </p>
                              <p className="font-18 font-outfit color-events-address weight-500">
                                March 17<sup>th</sup> – 19<sup>th</sup>, 2024 &nbsp;  <span className="hypen-color-events">|</span>&nbsp; Nashville, TN, USA</p>
                            </div>
                          </div>
                        </div>
                      </div> */}
                      {/* <div style={{display:"flex", justifyContent:"center" }}>
                      <div className="contact-3 d-lg-block d-none" style={{marginRight:"34px"}}>
                    <div className="all-3-btn theme-btn1">


                    <div
                  className="theme-btn4  d-inline-block margn-left"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <div  
                  style={{display:"flex", alignItems:"center"}}
                  
                  onClick={() => {
                      openEventScdule();
                    }}>
                  <Link
                 href=""
                    className="theme-btn5 font-outfit   weight-700  " style={{fontSize:'14px',     marginTop: "30px",
                    marginLeft: "35px"}}
                  >
                     Book A Meeting{" "}
                  
                  </Link>
                  </div>
                
                </div>

                    
               
                  
                    </div>
                  </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              
                <div className="col-lg-12">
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
                                  <span style={{color:"red"}}  className="error">{errors.first_name}</span>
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
                                  <span style={{color:"red"}} className="error">{errors.last_name}</span>
                                </div>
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
                                  <span style={{color:"red"}} className="error">{errors.phone_number}</span>
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="first-input">
                                  <input
                                    type="email"
                                    placeholder="Email Address"
                                    id="email"
                                    name="email"
                                    value={inputValue.email}
                                    onChange={handleChange}
                                  />
                                   <span style={{color:"red"}} className="error">{errors.email}</span>
                                </div>
                              </div>
                              {/* <div className="col-lg-12">
                          <div className="first-input">
                            <div className="first-name-input">
                              <select
                                name="country"
                                id="country"
                                className="country-area nice-select6"
                              >
                                <option value={1} data-display="Service Type">
                                  Service Type
                                </option>
                                <option value>Belgium</option>
                                <option value>Brezil</option>
                                <option value>Argentina</option>
                                <option value>Bangladesh</option>
                                <option value>Germany</option>
                              </select>
                            </div>
                          </div>
                        </div> */}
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
                                    <span style={{color:"red"}} className="error">{errors.message}</span>
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <div className="contact5-btn5 margin-t32 text-left">
                                  <button
                                    className="font-ks font-16 lineh-16 weight-700 color margin-t10 contcat5"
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
                              No 11, Ground Floor, Tek Tower,
                              OMR, Thoraipakkam, 
                                <br />
                                Chennai,
                               TN- 600097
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
                                alt=""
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

              {/* <div className="row">
                <div className="col-lg-12 margin-t60">
                  <div className="map-section-area">
                    <div className="mapouter">
                      <div className="gmap_canvas">
                        <iframe
                          className="gmap_iframe"
                           src="https://maps.google.com/maps?width=1598&amp;height=673&amp;hl=en&amp;q=University of Oxford&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                         
                        ></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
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
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
      </Layout>
      <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
      <Toaster
        open={toasterOpen}
        setOpen={setToasterOpen}
        message={toasterMessage}
        condition={toasterCondition}
      />
      {/* <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} /> */}

    </>
  );
}
