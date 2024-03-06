"use client";
import { useEffect, useState } from "react";
import { Select } from 'antd';
import {servicemassage } from '../ApiService/apiservice'
import VideoPopup from "@/components/elements/VideoPopup";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
import ScheduleEvents from "@/app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
const OPTIONS = ["MIPS","AR Analysis","HEDIS Reporting","Remote Patient Monitoring","Chronic Care Management","Interventional Radiology","Predictive Risk Analysis","Multi-Specialty Coding","Denial Management","Clinical Annotations of medical records","Closure of care gaps through AI/ML tools","Increasing Physician Revenue through CDI implementation","Risk Adjustment Coding: For Physicians","RADV Audits both Medicare and commercial payers"];
export default function Home() {
  const [selectedItems, setSelectedItems] = useState([]);

  // const filteredOptions = OPTIONS.filter((o) => !selectedItems.includes(o));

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
    phone_number: '',
    email: '',
    message: '',
  });
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Send message Sucessfully"
  );
  const [suberror,setSuberror]=useState(false)
  const [btnTitle, setBtnTitle] = useState("Submit");
  const handilservice = (selectedItems) => {
    setSuberror(false);
    setSelectedItems(selectedItems); // Update selectedItems state
  }
  const handleChange = async (e) => {

    const key = e.target.name;
    const value = e.target.value;
    setInputValue({ ...inputValue, [key]: value });
    setErrors({
      ...errors,
      [key]: value ? '' : `*${key.replace('_', ' ')} is required`});
  };
  const formSubmit = async () => {
    let formValid = true;
    const newErrors = { ...errors };

    if (selectedItems === null || selectedItems.length === 0) {
      formValid = false;
      setSuberror(true);
    }
    Object.keys(inputValue).forEach((key) => {
      if (!inputValue[key]) {
        formValid = false;
        newErrors[key] = `*${key.replace('_', ' ')} is required`;
      }
    
    });


    if (formValid) {
      setBtnTitle("Loading...");
      var result = await servicemassage(inputValue,selectedItems);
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
    setErrors(newErrors)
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

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenMobile, setIsModalOpenMobile] = useState(false);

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

  
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Services">
        <div>
        {/* <div className="secvice8-section-area section-padding8"> */}
                {/* <img src="/assets/images/elementor/elementor51.png" alt="" className="elementors14" /> */}
                {/* <div className="container"> */}
                    <div className="row">
                        <div className="col-lg-7 m-auto">
                            <div className="servicve-8-header text-center margin-b60">
                                {/* <span className=" about8 font-ks font-16 lineh-16 color39 weight-500 margin-b20 d-inline-block">Our
                                    Services</span> */}
                                {/* <h1 className="font-lora font-44 weight-600 lineh-52 color39 margin-b20">Expert Tax Consulting
                                    Services</h1> */}
                            </div>
                        </div>
                    </div>
                    <div className=" section-padding8" style={{padding:'34px 0 22px'}}>
          {/* <img
            src="/assets/images/elementor/elementor8.png"
            alt=""
            className="elementor-5 aniamtion-key-1"
          /> */}
          <div className="container " style={{ marginBottom: "36px" }}>
          <div className="row">
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service1.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      MIPS
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      MEAT Validation Unleashed! Scrutinize the clinical
                      indicators - Monitor, Evaluate, Assess, Treat.Transform
                      your validation process with MEAT excellence!.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      MIPS adjusts Medicare payments based on provider performance, encouraging quality improvement and aligning payment with value.
                      </p>
                      {/* <Link
                        href="/infographics4"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service2.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>{``}
                      AR Analysis 
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      HCC codes are instrumental in accurately categorising
                      health statuses by leveraging diagnostic codes found in
                      medical records.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      AR analysis optimizes cash flow, reduces balances, and ensures timely payments, enhancing financial performance and operational efficiency.
                      </p>
                      {/* <Link
                        href="/infographics6"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/services3.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      HEDIS Reporting
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      MEAT Validation Unleashed! Scrutinize the clinical
                      indicators - Monitor, Evaluate, Assess, Treat.Transform
                      your validation process with MEAT excellence!.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      HEDIS Reporting assesses healthcare quality, measuring services and outcomes, enhancing care delivery, and patient results.
                      </p>
                      {/* <Link
                        href="/infographics4"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service4.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Remote Patient Monitoring
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      HCC codes are instrumental in accurately categorising
                      health statuses by leveraging diagnostic codes found in
                      medical records.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Remote Patient Monitoring (RPM) tech lets providers track patients' health outside clinics, enhancing care and reducing in-person visits.
                      </p>
                      {/* <Link
                        href="/infographics6"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" 
                data-aos="fade-right"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service5.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Chronic Care Management
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Optimise healthcare with Risk Adjustment! Boost financial
                      stability, ensure accurate reimbursement, and enhance
                      patient care{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Chronic Care Management (CCM) coordinates care, creates plans, and manages medications to improve outcomes for chronic patients.

                      </p>
                      {/* <Link
                        href="/infographics1"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4"  data-aos="fade-left"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service6.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Interventional Radiology
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Unveil the power of HCC coding! Accurate risk
                      stratification for patient populations. Capture
                      comprehensive health data for optimal reimbursement.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Interventional Radiology (IR) uses imaging to perform minimally invasive procedures, treating diseases across body systems.
                      </p>
                      {/* <Link
                        href="/infographics3"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service7.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Predictive Risk Analysis
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Addressing the challenges related to data integration,
                      aggregation, risk identification, coding accuracy,
                      predictive analytics, and documentation improvements{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Predictive Risk Analysis uses data to forecast future events, helping organizations mitigate risks and make informed decisions.
                      </p>
                      {/* <Link
                        href="/infographics5"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4"  data-aos="fade-left"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}> 
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service8.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Multi-Specialty Coding 
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Unveil the power of HCC coding! Accurate risk
                      stratification for patient populations. Capture
                      comprehensive health data for optimal reimbursement.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Multi-Specialty Coding ensures accurate assignment of medical codes for various medical services across different specialties, including E/M, General Surgery, and more.
                      </p>
                      {/* <Link
                        href="/infographics3"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4"  data-aos="fade-down"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service9.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Denial Management
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Revolutionise risk management with AI! Harness predictive
                      analytics for proactive threat identification.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Denial management addresses claim denials, identifying causes, implementing actions, and monitoring performance to prevent future denials, optimizing revenue.
                      </p>
                      {/* <Link
                        href="/infographics2"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4"  data-aos="fade-down"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service10.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Clinical Annotations of medical records
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Revolutionise risk management with AI! Harness predictive
                      analytics for proactive threat identification.{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Clinical annotations in medical records provide context, clarify information, and help healthcare professionals understand patients' conditions and treatments.
                      </p>
                      {/* <Link
                        href="/infographics2"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
             
              
              <div className="col-lg-4" data-aos="fade-up"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service11.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Closure of care gaps through AI/ML tools
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Addressing the challenges related to data integration,
                      aggregation, risk identification, coding accuracy,
                      predictive analytics, and documentation improvements{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      AI/ML tools identify and address care gaps, using patient data to predict and suggest interventions, improving outcomes.
                      </p>
                      {/* <Link
                        href="/infographics5"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" 
                data-aos="fade-right"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service12.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea" style={{padding:'29px'}}>
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      Increasing Physician Revenue through CDI implementation
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      Optimise healthcare with Risk Adjustment! Boost financial
                      stability, ensure accurate reimbursement, and enhance
                      patient care{" "}
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      CDI implementation improves documentation, leading to higher reimbursement, reduced claim denials, and better quality scores.
                      </p>
                      {/* <Link
                        href="/infographics1"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
         
            <div className="row">
              <div className="col-lg-4" 
                data-aos="fade-right"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service13.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17"style={{textAlign:'center'}} >
                      Risk Adjustment Coding: For Physicians
                      </div>
                    </h1>
                    {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                   
                    </p> */}
                    <div className="portfolio-visible-textarea margin-t">

                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                         Risk Adjustment Coding ensures accurate documentation for patient care, optimizing revenue and minimizing compliance risks.
                      </p>
                      {/* <Link
                        href="/infographics1"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4"  data-aos="fade-down"
                data-aos-duration={800}>
                <div className="single-portfolio singlecase" style={{boxShadow:' 0px 4px 9px 2px #888888'}}>
                  <div className="portfolio-images singleportfolio">
                    <img
                      src="/assets/images/sectionImage1/service14.png"
                      alt=""
                      style={{ height: "390px", borderRadius: "5px" }}
                    />
                  </div>
                  <div className="portfolio-textarea">
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                      <div className="color-17" style={{textAlign:'center'}}>
                      RADV Audits both Medicare and commercial payers
                      </div>
                    </h1>
                      {/* <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Revolutionise risk management with AI! Harness predictive
                        analytics for proactive threat identification.{" "}
                      </p> */}
                    <div className="portfolio-visible-textarea margin-t">
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                      RADV Audits ensure Medicare Advantage data accuracy, minimizing overpayment risk and ensuring compliance with CMS requirements.
                      </p>
                      {/* <Link
                        href="/infographics2"
                        className="font-16 font-outfit weight-700 color lineh-26 ts text-uppercase margin-t30 d-inline-block learn-more1 learn-more"
                      >
                        LEARN MORE{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
           
            <div className="row">
             
              
              {/* <div className="col-lg-4"  data-aos="fade-left"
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
                    <p className="font-outfit weight-400 color-17 lineh-26 font-16">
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
                        href="/infographics3"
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
              </div> */}
              {/* <div className="col-lg-4" data-aos="fade-up"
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
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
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
                        href="/infographics4"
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
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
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
                        href="/infographics5"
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
                    <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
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
                        href="/infographics6"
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
              </div> */}
            </div>
            
          </div>
          {/* <img
            src="/assets/images/elementor/elementor11.png"
            alt=""
            className="elementor-11"
          /> */}
        </div>

                    {/* <div className="row">
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800}  style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/services1.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Risk Adjustment Coding</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts">Tax consultants can help
                                Risk Adjustment Coding (Retrospective, Prospective and Concurrent Reviews): For Physicians
</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}} >
                            <div className="service-8-boxarea text-center margin-b30" >
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/plan12.svg" alt="" className="ts"  style={{width:'53%'}}/>
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">RADV Audits</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts">RADV Audits (For Payers to maintain compliance subjected to CMS submission) both Medicare and commercial payers
</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/corporate-tax.svg" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Multi-Specialty Coding</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26  ts"> Multi-Specialty Coding {'( E/M (IP/OP)' }| General Surgery | Anesthesia | Occuloplastics | Radiology | SDS | ED Profee/Facility | Plastic Surgery | Cardiology Surgery{')'}
</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting4.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">HEDIS Reporting</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts " style={{margin:'47px 0'}}>HEDIS Reporting</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting5.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Predictive Risk Analysis</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0'}}>Predictive Risk Analysis</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting6.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Remote Patient Monitoring</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0 '}}>Remote Patient Monitoring</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/taxconsulting1.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts"> Chronic Care Management</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0 '}}>Chronic Care Management</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting3.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Interventional Radiology</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0 '}}>Interventional Radiology</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting4.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">MIPS</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0 '}}>MIPS</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting5.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Increasing Physician Revenue through CDI implementation</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 ts" style={{margin:'34.5px 0 '}}   >Increasing Physician Revenue through CDI implementation</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting5.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Closure of care gaps through AI/ML tools</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0 '}}>Closure of care gaps through AI/ML tools</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting2.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Clinical Annotations of medical records</Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 margin-b24 ts" style={{margin:'47px 0'}}>Clinical Annotations of medical records</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting6.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">AR Analysis </Link>
                                <p className="font-ks font-16 weight-500 colorhp12 lineh-26 ts" style={{margin:'34.5px 0'}}>AR Analysis (Decreasing the age of existing billing up to {'>'}75%)</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-easing="linear" data-aos-duration={800} style={{marginBottom:'30px'}}>
                            <div className="service-8-boxarea text-center margin-b30">
                                <div className="service-8-icons ts">
                                    <img src="/assets/images/icons/tax-consulting6.png" alt="" className="ts" />
                                </div>
                                <Link href="/servicemiddle" className="font-lora font-24 lineh-24 weight-600 color39 d-inline-block margin-b ts">Denial Management</Link>
                                <p className="font-ks font-16 weight-500 colorhp1 lineh-26 margin-b24 ts" style={{margin:'47px 0'}}>Denial Management</p>
                                <Link href="/servicemiddle" className="font-16 font-ks weight-700 color-h8 lineh-16 home8learn ts">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                            </div>
                        </div>
                     
                    </div> */}
                {/* </div> */}
            {/* </div> */}






            <div
            className="contact2-section-area section-padding5"
           
          >
            <img
              src="/assets/images/icons2/halfcircle.png"
              alt=""
              className="elementor14 aniamtion-key-1"
            />
          <div className="container">
          {/* <div className="row">
                <div
                  className="col-lg-12"
                  data-aos="fade-down"
                  data-aos-duration={800}
                >
                  <div className="contact2-header text-center margin-b60">
                  <span className="font-outfit font-16 lineh-16 weight-500  aropaln2 d-inline-block margin-b24" style={{color:'#0D1FCF'}}>
                  Contuct Us
                 </span>
                   
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                    Get In Touch With Us Today
                    </h1>
                  </div>
                </div>
              </div> */}
              <div className="row">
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
                            <input type="text" placeholder="First Name" value={inputValue.first_name}  id="first_name" name="first_name"  onChange={handleChange}/>
                            <span style={{color:"red"}}  className="error">{errors.first_name}</span>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="text" placeholder="Last Name" id="last_name" name="last_name" value={inputValue.last_name}  onChange={handleChange} />
                            <span style={{color:"red"}}  className="error">{errors.last_name  }</span>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="number" placeholder=" Phone Number" id="phone_number" name="phone_number" value={inputValue.phone_number}  onChange={handleChange} />
                            <span style={{color:"red"}}  className="error">{errors.phone_number}</span>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="email" placeholder="Email Address" id="email" name="email" value={inputValue.email}  onChange={handleChange} />
                            <span style={{color:"red"}}  className="error">{errors.email}</span>
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="textarea" style={{marginTop:'25px'}}>
                          <Select 
                              mode="multiple"
                              placeholder={(
                                <div style={{ /* Add your custom placeholder styles here */
                                    // fontStyle: 'italic',
                                    color: '#727272',
                                    // fontWeight:"600px",
                                    fontSize:'15.6px',
                                    // color: #727272;
                                    // font-size: 15.6px;
                                    paddingLeft: '7px'
                                }}>
                                    
                                      Select Service
                                </div>
                                    )}
                                // placeholder="Inserted are removed"
                                value={selectedItems}
                                onChange={(selectedItems) => handilservice(selectedItems)}
                                  style={{ width: '100%',height:"60px" }}
                                options={OPTIONS.map((item) => ({
                                value: item,
                                label: item,
                                   }))}
                              />
                              {suberror===true? <span style={{color:"red"}}  className="error">*service is required</span>:""}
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
                             <span style={{color:"red"}}  className="error">{errors.message}</span>
                          </div>
                        </div>
                   




                              <div className="col-lg-12">
                                <div className="contact5-btn5 margin-t32 text-left">
                                  <button

                                    className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5"
                                    type="submit"
                                    style={{background: "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"}}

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
                                <a className="color">
                                +1 (302) 956-4566
                                </a>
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
                                <a
                                  
                                  className="color-17"
                                >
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
          {/* <Cta3 /> */}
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
      
      <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} />
      <ScheduleEventsMobile
        open={isModalOpenMobile}
        setOpen={setIsModalOpenMobile}
      />
    </>
  );
}
