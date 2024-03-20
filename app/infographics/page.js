"use client";
import { useEffect, useState } from "react";
import VideoPopup from "@/components/elements/VideoPopup";
import Layout from "@/components/layout/Layout";
import Casestudy1 from "@/components/sections/Casestudy1";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import Head from "next/head";
import Script from "next/script";
export default function Home() {
  const [inputValue, setInputValue] = useState({
    email: "",
  });
  const [error,setError]=useState(false)
  const [errormsg,setErrormsg]=useState("")
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Subscribed Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("Subscribe");

  const handleChange = async (e) => {
    setError(false)
    const key = e.target.name;
    const value = e.target.value;
    setInputValue({ ...inputValue, [key]: value });
  };

  const formSubmit = async (event) => {
    
    console.log(inputValue)
    event.preventDefault();
    if(inputValue.email!=""){
     
      var regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
      if(regex.test(inputValue.email))
      {
        
        setError(false)
        const form = event.currentTarget;
        setBtnTitle("Loading...");
        var result = await subscribePost(inputValue);
        if (result?.status == 200) {
          setInputValue({
            email: "",
          });
          setBtnTitle("Subscribe");
          setToasterOpen(true);
          setToasterCondition("SUCCESS");
          setToasterMessage("Subscribed Sucessfully");
        } else {
          setBtnTitle("Subscribe");
          setToasterOpen(true);
          setToasterCondition("FAILURE");
          setToasterMessage("Subscribed Failed");
        }
      }
      else{
        setErrormsg("Place enter the valid email address")
        setError(true)
      }
     
    }else{
      console.log(inputValue.email)
      setErrormsg("Place enter the email address")
      setError(true)
      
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
      </Head>
      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Infographics">
        <div className=" section-padding8" style={{padding:'34px 0 33px'}}>
          {/* <img
            src="/assets/images/elementor/elementor8.png"
            alt=""
            className="elementor-5 aniamtion-key-1"
          /> */}
          <div className="container " style={{ marginBottom: "36px" }}>
            <div className="row" style={{width:'100%'}}>
              <div
                className="col-lg-12"
                data-aos="fade-down"
                data-aos-duration={800}
              >
                <div className="case-study-header text-center margin-b60">
                  {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                  {/* <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                  A place to get an insight into the information and inspirational trends.
                  </h1> */}
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4" 
                data-aos="fade-right"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase " >
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info1.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17" >
                        Key Benefits of Risk Adjustment
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Optimise healthcare with Risk Adjustment! Boost financial
                      stability, ensure accurate reimbursement, and enhance
                      patient care{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Target interventions, allocate resources efficiently,
                        and stay compliant.
                      </p>
                      <Link
                        href="/key-benefits-of-risk-adjustment"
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
              <div className="col-lg-4"  data-aos="fade-down"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info2.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        How AI helps in Risk Management
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Revolutionise risk management with AI! Harness predictive
                      analytics for proactive threat identification.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Embrace AI to safeguard your future.
                      </p>
                      <Link
                        href="/how-i-helps-in-risk-management"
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
              <div className="col-lg-4"  data-aos="fade-left"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info3.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17">
                        Key Features of HCC
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-29 font-16">
                      Unveil the power of HCC coding! Accurate risk
                      stratification for patient populations. Capture
                      comprehensive health data for optimal reimbursement.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Leverage AI-assisted coding for precision and
                        efficiency.
                      </p>
                      <Link
                        href="/key-features-of-hcc"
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
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info4.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        MEAT Validation
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      MEAT Validation Unleashed! Scrutinize the clinical
                      indicators - Monitor, Evaluate, Assess, Treat.Transform
                      your validation process with MEAT excellence!.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Boost compliance, mitigate risks, and elevate healthcare
                        precision.
                      </p>
                      <Link
                        href="/meat-validation"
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
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info5.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        Solution of Encipherhealth
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Addressing the challenges related to data integration,
                      aggregation, risk identification, coding accuracy,
                      predictive analytics, and documentation improvements{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Here's a solution framework for each of these areas.
                      </p>
                      <Link
                        href="/solution-of-encipherhealth"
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
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase">
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/info6.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-29 color-17 margin-b14">
                      <div className="color-17">
                        HCC risk adjustment coding services
                      </div>
                    </h1>
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      HCC codes are instrumental in accurately categorising
                      health statuses by leveraging diagnostic codes found in
                      medical records.{" "}
                    </p>
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        This critical process significantly enhances risk
                        adjustment methodologies, ultimately leading to
                        increased payment accuracy.
                      </p>
                      <Link
                        href="/hcc-risk-adjustment-coding-services"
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
            src="/assets/images/elementor/elementor11.png"
            alt=""
            className="elementor-11"
          /> */}
        </div>
        {/* <Cta3 /> */}
        <div className="events_main_container  " style={{ display:'flex' ,justifyContent:'center',background:'#F5F6FE'}}>
        {/* <div className="container"> */}
          <div className="row container" style={{padding:'10px', display:'flex' ,justifyContent:'center'}}>
          <div className="col-lg-6 events_container"
                 data-aos="fade-right"
                 data-aos-duration={1000}
                //  style={{border:"1px solid #1a237e"}}

                >
                  <div className="cta5-auhtor6-area">
                    <h1 className="font-outfit font-26 lineh-52 color weight-600 margin-b text-capitalize events-title">
                    Find us at the next conference
                    </h1>
                   {/* <div className="d-flex">
                    <div className="events_dot_logo">
                    <img src="/assets/images/events/favorite.png" alt="" />

                    </div>
                   <div>
                   <p className="font-outfit font-22 lineh-38 weight-500 events-heading">
                    HIMSS24
                    </p>
                    <p className="font-outfit font-20 lineh-38 weight-500 events-visit">
                    Non-exhibiting visit
                    </p>
                    <p className="font-18 font-outfit color-events-address weight-500">Booth #686, March 11<sup>th</sup> – 15<sup>th</sup>, 2024&nbsp; <span className="hypen-color-events">|</span>&nbsp; Orlando, FL, USA</p>
                   </div>
                   </div> */}
                  </div>
                  <div className="cta5-auhtor6-area events-2">
                  <div className="d-flex">
                    <div className="events_dot_logo">
                    <img src="/assets/images/events/favorite.png" alt="" />

                    </div>
                   <div>
                    <p className="font-outfit font-22 lineh-38 weight-500 color-21 events-heading">
                    RISE National 2024 
                    </p>
                    {/* <p className="font-outfit font-20 lineh-38 weight-500 events-visit">
                    Non-exhibiting visit
                    </p> */}
                    <p className="font-18 font-outfit color-events-address weight-500">March 17<sup>th</sup> – 19<sup>th</sup>, 2024   &nbsp; <span className="hypen-color-events">|</span>&nbsp; Nashville, TN, USA</p>
                  </div>
                  </div>
                   </div>
                </div>
            <div
              className="col-lg-6 sub_container"
              data-aos="fade-right"
              data-aos-duration={1000}
              style={{display:'flex',flexDirection:'column',alignItems:'center'}}
            >
              <div className="cta2-textarea">
                <h1 className="font-outfit font-26  color weight-600 margin-b" style={{textAlign:'center',lineHeight:'36px'}}>
                  Don't Miss Out on Important News and Insights
                </h1>
                <p className="font-outfit font-16 lineh-26 weight-400 color"  style={{textAlign:'center'}}>
                  Unlock the future of healthcare coding with our AI-Driven Risk
                  Adjustment Solutions. Let us simplify your ICD-10 and HCC
                  coding challenges!
                </p>
              </div>
              <div className="cta2-from-area form-align-cta" style={{display:'flex',flexDirection:'column'}}>
                <form onSubmit={formSubmit}>
                  <div className="input1-area">
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={inputValue.email}
                      id="email"
                      name="email"
                      onChange={handleChange}
                    />
                  </div>
                  <div
                    className="theme5-btn"
                    style={{ display: "flex", height: "46px" }}
                  >
                    <button className="font-16 weight-700 lineh-16 color font-outfit">
                      {btnTitle}
                      <span className="ml-10">
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </button>
                  </div>
                </form>
                {error===true ? <label style={{color:'rgb(225 224 224)',marginLeft:'1.5pc'}}>{errormsg} </label>:""}
              </div>
              
            </div>
           
          </div>
        {/* </div> */}
        {/* <img
          src="/assets/images/elementor/elementor13.png"
          alt=""
          className="elementor-13"
        /> */}
      </div>

        {/* <div className="blogleft-section-area section-padding5">
          <div className="container">
            <div className="row">
              <div className="col-lg-4">
                <div className="secrch-areacase margin-b30">
                  <h1 className="font-24 lineh-24 weight-600 color-29  font-lora margin-b24">
                    Search
                  </h1>
                  <form>
                    <div className="caseinput-area">
                      <input type="text" placeholder="Search..." />
                      <span>
                        <i className="fa-solid fa-magnifying-glass" />
                      </span>
                    </div>
                  </form>
                </div>
                <div className="serviceour-area">
                  <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">
                    Blog Categories
                  </h1>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Business Growth Plan
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Financial Planning
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Best Marketing Analysis
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Tax Managment Plan
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Estate Planning
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                  <div className="singlepalnning-area margin-b20">
                    <Link
                      href="#"
                      className="font-18 font-ks lineh-18 weight-600 color-29 ts"
                    >
                      Invesment Managmentt
                    </Link>
                    <span>
                      <i className="fa-solid fa-angle-right ts" />
                    </span>
                  </div>
                </div>
                <div className="recenrblos-area">
                  <h1 className="font-24 lineh-24 weight-600 color-29  font-lora margin-b24">
                    Recent Blogs
                  </h1>
                  <div className="recentblog-text margin-b40">
                    <div className="recent-images">
                      <img src="/assets/images/sectionimg/recent1.png" alt="" />
                    </div>
                    <div className="recentblogsall">
                      <div className="blog-date-list margin-b12">
                        <img src="/assets/images/icons/daterane.png" alt="" />
                        <Link
                          href="#"
                          className="font-16 lineh-16 font-ks weight-600 color-29"
                        >
                          05 Nov 2023
                        </Link>
                      </div>
                      <h1 className="font-16 lineh-24 weight-600 color-29 font-ks">
                        <Link href="/blogmiddle" className="color-29 ts">
                          Identify implement the right technological solutions
                        </Link>
                      </h1>
                    </div>
                  </div>
                  <div className="recentblog-text margin-b40">
                    <div className="recent-images">
                      <img src="/assets/images/sectionimg/recent2.png" alt="" />
                    </div>
                    <div className="recentblogsall">
                      <div className="blog-date-list margin-b12">
                        <img src="/assets/images/icons/daterane.png" alt="" />
                        <Link
                          href="#"
                          className="font-16 lineh-16 font-ks weight-600 color-29"
                        >
                          14 Jun 2023
                        </Link>
                      </div>
                      <h1 className="font-16 lineh-24 weight-600 color-29 font-ks">
                        <Link href="/blogmiddle" className="color-29 ts">
                          Identify implement the right technological solutions
                        </Link>
                      </h1>
                    </div>
                  </div>
                  <div className="recentblog-text margin-b40">
                    <div className="recent-images">
                      <img src="/assets/images/sectionimg/recent3.png" alt="" />
                    </div>
                    <div className="recentblogsall">
                      <div className="blog-date-list margin-b12">
                        <img src="/assets/images/icons/daterane.png" alt="" />
                        <Link
                          href="#"
                          className="font-16 lineh-16 font-ks weight-600 color-29"
                        >
                          23 May 2023
                        </Link>
                      </div>
                      <h1 className="font-16 lineh-24 weight-600 color-29 font-ks">
                        <Link href="/blogmiddle" className="color-29 ts">
                          Identify implement the right technological solutions
                        </Link>
                      </h1>
                    </div>
                  </div>
                  <div className="recentblog-text margin-b20">
                    <div className="recent-images">
                      <img src="/assets/images/sectionimg/recent4.png" alt="" />
                    </div>
                    <div className="recentblogsall">
                      <div className="blog-date-list margin-b12">
                        <img src="/assets/images/icons/daterane.png" alt="" />
                        <Link
                          href="#"
                          className="font-16 lineh-16 font-ks weight-600 color-29"
                        >
                          {" "}
                          05 Jan 2023
                        </Link>
                      </div>
                      <h1 className="font-16 lineh-24 weight-600 color-29 font-ks">
                        <Link href="/blogmiddle" className="color-29 ts">
                          Identify implement the right technological solutions
                        </Link>
                      </h1>
                    </div>
                  </div>
                </div>
                <div className="tags-area margin-t32">
                  <h1 className="font-24 lineh-24 weight-600 color-29  font-lora margin-b24">
                    Popular Tags
                  </h1>
                  <ul>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29 m-0"
                      >
                        Consulting
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29"
                      >
                        Business
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29"
                      >
                        Finance
                      </Link>
                    </li>
                  </ul>
                  <ul>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29 m-0"
                      >
                        Business Evaluation
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29"
                      >
                        Advice Business
                      </Link>
                    </li>
                  </ul>
                  <ul>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29 m-0"
                      >
                        Consulting Process
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="font-ks font-16 lineh-26 weight-500 color-29"
                      >
                        Marketing
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="author-area">
                  <h1 className="font-24 lineh-24 weight-600 color-29  font-lora margin-b24">
                    Our Author
                  </h1>
                  <ul>
                    <li className="m-0">
                      <img
                        src="/assets/images/sectionimg/author1.png"
                        alt=""
                        className="m-0"
                      />
                    </li>
                    <li>
                      <img src="/assets/images/sectionimg/author2.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/images/sectionimg/author3.png" alt="" />
                    </li>
                    <li>
                      <img src="/assets/images/sectionimg/author4.png" alt="" />
                    </li>
                  </ul>
                </div>
                <div className="needed-section">
                  <h1 className="font-lora font-24 lineh-30 weight-600 color-29 margin-b24">
                    If You Need Any Help Contact With Us
                  </h1>
                  <Link
                    href="/tel:+917052101786"
                    className="font-16 weight-700 color fon-ks lineh-16"
                  >
                    <img src="/assets/images/icons/phone9.svg" alt="" />
                    +91 705 2101 786
                  </Link>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="blogleftinner3-area">
                  <img
                    src="/assets/images/sectionimg/blogleftimg1.png"
                    alt=""
                    className="w-100 innerimg"
                  />
                  <div className="afteralex-area">
                    <div className="alex">
                      <img src="/assets/images/sectionimg/alex1.png" alt="" />
                      <Link href="#" className="color-29">
                        <p className="font-ks font-16 lineh-24 weight-600 color-29">
                          Alex Robartson
                        </p>
                      </Link>
                    </div>
                    <div className="alex">
                      <img src="/assets/images/icons/daterane.png" alt="" />
                      <Link
                        href="#"
                        className="font-16 lineh-16 font-ks weight-500 color-29"
                      >
                        05 Jun 2023
                      </Link>
                    </div>
                    <div className="alex">
                      <img src="/assets/images/icons/tag1.png" alt="" />
                      <Link href="#" className="color-29">
                        <p className="font-ks font-16 lineh-24 weight-600 color-29">
                          Business Evaluation
                        </p>
                      </Link>
                    </div>
                    <div className="alex alex1">
                      <img src="/assets/images/icons/cmnt1.svg" alt="" />
                      <Link href="#" className="color-29">
                        <p className="font-ks font-16 lineh-24 weight-600 color-29">
                          2 Comments
                        </p>
                      </Link>
                    </div>
                  </div>
                  <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                    Organizational Development And Leadership Consulting
                  </h1>
                  <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                    It is important for leaders to pause and brainstorm ideas to
                    help employees rejuvenate. Companies often believe that
                    devoting work hours to team socialization is a waste of
                    time. Let us consider a situation. Imagine a book with no
                    spaces. Yes, all the words put together with the aim to make
                    sense and deliver knowledge but without spaces. Will it be
                    of any use? What value can it provide one it? All it can
                    lead to is stress and confusion. Hence, it is important to
                    take breaks. It is important.
                  </p>
                  <p className="font-ks fotn-16 weight-500 lineh-26 color-30 ">
                    Our mission is to be more than just consultants – we aim to
                    be your strategic partners, working collaboratively to
                    transform your vision into reality. By combining industry
                    insights with tailored solutions, we help you navigate the
                    complexities of today's business landscape and achieve.
                  </p>
                  <div className="border30" />
                  <img
                    src="/assets/images/sectionimg/blogleftimg2.png"
                    alt=""
                    className="w-100 innerimg"
                  />
                  <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t32">
                    Organizational Development And Leadership Consulting
                  </h1>
                  <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                    With years of experience across a diverse range of
                    industries, we understand the challenges you face. Our
                    proven track record of delivering results speaks to our
                    commitment to excellence. Whether you're a startup seeking
                    to disrupt the market or an established corporation looking
                    to streamline operations, our tailored approach ensures that
                    your unique needs are met.
                  </p>
                  <div className="checkservice-area">
                    <ul>
                      <li>
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img src="/assets/images/icons/check1.png" alt="" />
                          </span>
                          Share your expert insights, tips, and advice
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div className="checkservice-area">
                    <ul>
                      <li>
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img src="/assets/images/icons/check1.png" alt="" />
                          </span>
                          Detail your consulting process and methodology
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div className="checkservice-area">
                    <ul>
                      <li>
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img src="/assets/images/icons/check1.png" alt="" />
                          </span>
                          Include a contact form for visitors to submit
                          inquiries
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div className="checkservice-area m-0">
                    <ul>
                      <li>
                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                          <span>
                            <img src="/assets/images/icons/check1.png" alt="" />
                          </span>
                          List the industries you specialize in and have
                          experience with
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div className="peragraph-pera peragraeabg">
                    <p className="font-16 font-ks font-16 lineh-26 weight-500 color ts">
                      Don't just take our word for it. Explore our case studies
                      to see how we've transformed to be businesses like yours.
                      Discover how we've helped companies increase market share,
                      boost a revenues, and enhance their competitive edge.
                      Digital Transformation: Leverage technology to transform
                      your business and meet evolving customer demands.
                    </p>
                  </div>
                  <div className="row align-items-center">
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
                          that encourages visitors to explore further and engage
                          with your business.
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
                  </div>
                  <div className="border30 borderpadding" />
                  <div className="postsocial-area">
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
                  </div>
                  <div className="boredr30 borderpadding1" />
                  <h1 className="font-24 weight-600 color-29 font-lora ">
                    Blog Comments (2)
                  </h1>
                  <div className="reply-section-area margin-b30 margin-t32">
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
                              08 Jan 2023
                            </p>
                          </Link>
                        </div>
                      </div>
                      <Link href="#">
                        <span className="font-ks font-16 weight-600 color-29 lineh-20">
                          <i className="fa-solid fa-reply" />
                          Reply
                        </span>
                      </Link>
                    </div>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                      As a small business owner, I was struggling to identify
                      the best growth strategies. Your Consulting Firm Name]
                      provided game-changing insights that not only increased my
                      revenue but also helped me optimize my operations.{" "}
                    </p>
                  </div>
                  <div className="reply-section-area">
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
                              08 Jan 2023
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
                      provided game-changing insights that not only increased my
                      revenue but also helped me optimize my operations.{" "}
                    </p>
                  </div>
                  <div className="blogontact-section-area">
                    <h1 className="font-24 weight-600 color-29 font-lora margin-b">
                      Leave a Reply
                    </h1>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30">
                      Provide clear contact information, including phone number,
                      email, and address.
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}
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
                    We believe that informed clients make better Law decisions.
                    As part of our service, we'll provide educational resources
                    and workshops to help.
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
      </Layout>
  </>
  );
}
