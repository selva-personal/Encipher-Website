
"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Service13 from "@/components/sections/Service13";
import Link from "next/link";
import { sendMessagePost } from "../../app/ApiService/apiservice";
import  Toaster  from "../../components/toaster/page";
import CounterUp from "@/components/elements/CounterUp";
export default function Home() {


  const [inputValue, setInputValue] = useState({
    first_name:"",
    last_name:"",
    email:"",
    phone_number:"",
    message:""
  });
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState("Send message Sucessfully");
  const [btnTitle, setBtnTitle] = useState("Submit");



  const handleChange = async (e) => {
    const key = e.target.name;
    const value = e.target.value;
    setInputValue({ ...inputValue, [key]: value });
  };

  const formSubmit=async()=>{
    if(inputValue.email !="" ){
    setBtnTitle("Loading...")
    var result  = await sendMessagePost(inputValue);
    if(result?.status == 200){
      setInputValue({
        first_name:"",
        last_name:"",
        email:"",
        phone_number:"",
        message:""
      });
      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("SUCCESS");
      setToasterMessage("Send Message Sucessfully");
    }else{
      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("FAILURE");
      setToasterMessage("Send Message Failed");
    }
  }
  }

  useEffect(() => {

  }, []);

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
      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Products"
        img="/"
      >
        <div>

        <div className="service-tax-area section-padding5">
        <img
          src="/assets/images/elementor/elementor5.png"
          alt=""
          className="elementoe5"
        />
        <div className="container">
          <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
            >
              <div className="service-tax-header text-center p-0" >
                <span className="font-18 font-ks lineh26 weight-500 color34 margin-b d-inline-block">
                  Our Service
                </span>
                <h1 className="font-lora font-42 lineh-50 weight-500 margin-b24 color34">
                  Tax consultants assist businesses with their corporate tax
                  obligations, including{" "}
                  <span className="tax-palnning">tax planning</span>
                </h1>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-down"
              data-aos-duration={1000}
            >
              <div className="tax-consulting-box text-center">
                <div className="tax-box-area">
                  <img src="/assets/images/icons/tax-icon.png" alt="" />
                </div>
                <Link href="/servicemiddle">
                  <h1 className="font-lora font-24 lineh-26 weight-600 color-17 margin-b">
                    Tax Planning jii
                  </h1>
                </Link>
                <p className="font-ks font-16 lineh-26 colorp weight-500 margin-b24">
                  Tax consultants can help individual and businesses develop
                  effective tax planning strategies to reduce tax liabilities
                  legally.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-ks font-16 lineh-16 weight-700 color-5 learnmore"
                >
                  Learn More{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-down"
              data-aos-duration={1200}
            >
              <div className="tax-consulting-box text-center">
                <div className="tax-box-area">
                  <img src="/assets/images/icons/vat-icon.svg" alt="" />
                </div>
                <Link href="/servicemiddle">
                  <h1 className="font-lora font-24 lineh-26 weight-600 color-17 margin-b">
                    Income Tax Preparation
                  </h1>
                </Link>
                <p className="font-ks font-16 lineh-26 colorp weight-500 margin-b24">
                  Tax consultants can help individual and businesses develop
                  effective tax planning strategies to reduce tax liabilities
                  legally.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-ks font-16 lineh-16 weight-700 color-5 learnmore"
                >
                  Learn More{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-down"
              data-aos-duration={1400}
            >
              <div className="tax-consulting-box text-center">
                <div className="tax-box-area">
                  <img src="/assets/images/icons/corporate-tax.svg" alt="" />
                </div>
                <Link href="/servicemiddle">
                  <h1 className="font-lora font-24 lineh-26 weight-600 color-17 margin-b">
                    Corporate Tax Services
                  </h1>
                </Link>
                <p className="font-ks font-16 lineh-26 colorp weight-500 margin-b24">
                  Tax consultants can help individual and businesses develop
                  effective tax planning strategies to reduce tax liabilities
                  legally.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-ks font-16 lineh-16 weight-700 color-5 learnmore"
                >
                  Learn More{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
            
           
          </div>
         <div >
         <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-down"
              data-aos-duration={1000}
             
            >
              <div className="tax-consulting-box text-center">
                <div className="tax-box-area">
                  <img src="/assets/images/icons/tax-icon.png" alt="" />
                </div>
                <Link href="/servicemiddle">
                  <h1 className="font-lora font-24 lineh-26 weight-600 color-17 margin-b">
                    Tax Planning jii
                  </h1>
                </Link>
                <p className="font-ks font-16 lineh-26 colorp weight-500 margin-b24">
                  Tax consultants can help individual and businesses develop
                  effective tax planning strategies to reduce tax liabilities
                  legally.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-ks font-16 lineh-16 weight-700 color-5 learnmore"
                >
                  Learn More{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
          
         </div>
  
          </div>
          {/* <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-up"
              data-aos-duration={1200}
            >
              <div className="theme-btn2 margin-t32 text-center">
                <Link
                  href="/servicev1"
                  className="font-16 weight-700 lineh-26 color font-ks theme-get-tex"
                >
                  Explore Our Services{" "}
                  <img src="/assets/images/icons/arrowright.svg" alt="" />
                </Link>
              </div>
            </div>
          </div> */}
        </div>
      </div>









      <div className="client3-section-area section-padding5" style={{marginTop:"30px"}}>
          <div className="container">
            <div className="row ">
              <div
                className="col-lg-6 align-items-center"

                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">How
                                    it works</span> */}
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    {" "}
                    Integrated Digital Health Data Acquisition
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                    Acquire essential data swiftly with adaptable EHR data
                    services, tailored to your organization and healthcare
                    partners' needs for seamless collaboration and efficient
                    operations
                  </p>
                  <div className="accordian-area">
                    <div
                      className="accordion accordian4 "
                      id="accordionExample"
                    >
                      <div
                        className="accordion-item "
                        data-aos="fade-right"
                        data-aos-duration={800}
                      >
                        <h2
                          className="accordion-header "
                          onClick={() => handleClick(1)}
                        >
                          <button
                            className={
                              isActive.key == 1
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            Data Integration & Aggregation
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className={
                            isActive.key == 1
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Integrate data from multiple sources, such as
                              Electronic Health Records (EHRs), claims data, lab
                              results and other relevant healthcare systems.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1000}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(2)}
                        >
                          <button
                            className={
                              isActive.key == 2
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                          >
                            Risk Identification & Stratification
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className={
                            isActive.key == 2
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Utilize algorithms and analytics to identify
                              patients with potential chronic conditions or
                              high-risk medical conditions.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1200}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(3)}
                        >
                          <button
                            className={
                              isActive.key == 3
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                          >
                            Coding Accuracy
                          </button>
                        </h2>
                        <div
                          id="collapseThree"
                          className={
                            isActive.key == 3
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              AI driven capability to assign appropriate codes
                              to patients based on their health status and
                              medical conditions.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1400}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(4)}
                        >
                          <button
                            className={
                              isActive.key == 4
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Predictive Analytics
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 4
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Support proactive interventions and care
                              management strategies based on risk predictions.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1600}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(5)}
                        >
                          <button
                            className={
                              isActive.key == 5
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Documentation Improvements
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 5
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Facilitate better documentation practices to
                              capture all relevant information for risk
                              adjustment.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1800}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(6)}
                        >
                          <button
                            className={
                              isActive.key == 6
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Compliance & Auditing
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 6
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Features that support compliance with regulatory
                              requirements and guidelines ,such as those set by
                              CMS.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={2000}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(7)}
                        >
                          <button
                            className={
                              isActive.key == 7
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Reporting and Analytics
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 7
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Help providers understand their patient
                              population's risk distribution and potential areas
                              for improvement.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>



              <div
                className="col-lg-6"
                data-aos="fade-right"
                data-aos-duration={800}
              >
                <div className="client3-section-textarea">
                  {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">
                    How it works
                  </span> */}
                  <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                    Risk Adjustment
                  </h1>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30  margin-b30">
                    Risk adjustment programs are entrusted with optimizing value
                    for their organizations while upholding the utmost standards
                    of coding precision.
                  </p>
                  <div className="accordian-area">
                    <div className="accordion accordian4" id="accordionExample">
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={800}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(8)}
                        >
                          <button
                            className={
                              isActive.key == 8
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            HCC Indicator
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className={
                            isActive.key == 8
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Encipher's HCC Indicator is a platform designed
                              for retrospective risk adjustment coding and
                              quality assurance. It utilizes established
                              technology to streamline and enhance comprehensive
                              and accurate operations.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1000}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(9)}
                        >
                          <button
                            className={
                              isActive.key == 9
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                          >
                            HCC Scrutinizer
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className={
                            isActive.key == 9
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Encipher's HCC scrutinizer is a cloud-based
                              platform for risk adjustment auditing,
                              incorporating state-of-the-art AI algorithms to
                              verify source encounter notes related to submitted
                              HCCs. This streamlines and simplifies the entire
                              auditing process.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1200}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(10)}
                        >
                          <button
                            className={
                              isActive.key == 11
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                          >
                            HCC Comprehensive
                          </button>
                        </h2>
                        <div
                          id="collapseThree"
                          className={
                            isActive.key == 12
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              HCC Comprehensive is a platform for risk
                              adjustment coding and auditing that empowers teams
                              to conduct comprehensive chart reviews
                              efficiently.
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* <div
                        className="accordion-item"
                        data-aos="fade-right"
                        data-aos-duration={1400}
                      >
                        <h2
                          className="accordion-header"
                          onClick={() => handleClick(4)}
                        >
                          <button
                            className={
                              isActive.key == 4
                                ? "accordion-button"
                                : "accordion-button collapsed"
                            }
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                          >
                            Strategy Development
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className={
                            isActive.key == 4
                              ? "accordion-collapse collapse show"
                              : "accordion-collapse collapse"
                          }
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                              Once the tailored solutions are presented, we will
                              work to collaboratively with you to develop a
                              strategic plan .
                            </p>
                          </div>
                        </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      
















      <div className="tax-counterarea section-padding5">
        <div className="container backgroud-positions">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="fade-left"
              data-aos-duration={1000}
            >
              <div className="tax-consulttext">
                <div className="tax-consult">
                  <span className="font-18 font-ks lineh26 weight-500 color-17 margin-b d-inline-block">
                    Tax Consulting Fact
                  </span>
                  <h1
                    className="font-lora font-42 lineh-50 weight-500 margin-b24 color34"
                    data-aos="fade-left"
                    data-aos-duration={1200}
                  >
                    Reach out to our expert team today to schedule a{" "}
                    <span className="consultant">consultation.</span>
                  </h1>
                  <p className="font-ks font-16 lineh-26 colorp weight-500">
                    Confidentiality and Ethics: We adhere to the highest
                    professional standards of confidentiality and ethics. You
                    can trust us to handle your sensitive financial information
                    with the utmost care and discretion.
                  </p>
                  <p className="font-ks font-16 lineh-26 colorp weight-500 margin-t">
                    Proactive Strategies: We believe in proactive tax planning
                    rather than reactive measures. By anticipating changes in
                    tax laws and identifying help.{" "}
                  </p>
                  <div
                    className="theme-btn2 margin-t32"
                    data-aos="fade-left"
                    data-aos-duration={1300}
                  >
                    <Link
                      href="/contact1"
                      className="font-16 weight-700 lineh-26 color font-ks theme-get-tex"
                    >
                      Schedule Consultation
                      <img src="/assets/images/icons/arrowright.svg" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="counter-area">
                <img
                  src="/assets/images/background/counetrbg.png"
                  alt=""
                  className="counetrbg"
                />
                <div className="row align-items-center">
                  <div
                    className="col-lg-6 col-md-6"
                    data-aos="zoom-in"
                    data-aos-duration={800}
                  >
                    <div className="counter1">
                      <div className="counter-boxarea">
                        <h1 className="font-40 font-lora weight-600 lineh-50 color-19 margin-b">
                          {" "}
                          <CounterUp count={499} />
                        </h1>
                        <p className="font-ks font-20 lineh-20 colorp weight-500">
                          Tax Services
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-lg-6 col-md-6"
                    data-aos="zoom-in"
                    data-aos-duration={1000}
                  >
                    <div className="counter1">
                      <div className="counter-boxarea">
                        <img
                          src="/assets/images/elementor/elementor4.png"
                          alt=""
                          className="elementor6"
                        />
                        <h1 className="font-40 font-lora weight-600 color-19 margin-b lineh-50">
                          {" "}
                          <CounterUp count={35000} />
                        </h1>
                        <p className="font-ks font-20 lineh-20 colorp weight-500">
                          Retail Investors
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-lg-6 col-md-6"
                    data-aos="zoom-in"
                    data-aos-duration={1200}
                  >
                    <div className="counter1">
                      <div className="counter-boxarea">
                        <h1 className="font-40 font-lora weight-600 color-19 margin-b">
                          $<CounterUp count={300} />
                          B+
                        </h1>
                        <p className="font-ks font-20 lineh-20 colorp weight-500">
                          Trade value Filled
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-lg-6 col-md-6"
                    data-aos="zoom-in"
                    data-aos-duration={1400}
                  >
                    <div className="counter1">
                      <div className="counter-boxarea">
                        <h1 className="font-40 font-lora weight-600 lineh-50 color-19 margin-b">
                          <CounterUp count={6} />
                          M+
                        </h1>
                        <p className="font-ks font-20 lineh-20 colorp weight-500">
                          Tax Return filed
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


      <div className="about-section-area section-padding14 margin-b40">
        <div className="container">
          <div className="row align-items-center">
          <div
              className="col-lg-6"
              data-aos="fade-left"
              data-aos-duration={1000}
            >
              <div className="about-pages-area">
                <div className="about-textarea">
                  <span className="font-18 font-ks lineh26 weight-500 color34 margin-b d-inline-block">
                    <div
                      className="theme-btn2 margin-t32"
                      data-aos="fade-left"
                      data-aos-duration={1200}
                    >
                      <div className="font-30 weight-700 lineh-26 color font-ks theme-get-tex"  style={{width:"646px"}}>
                        Cogent AI{" "}
                        {/* <img src="/assets/images/icons/arrowright.svg" alt="" /> */}
                      </div>
                    </div>
                  </span>

                  <h1
                    className="font-lora font-20 lineh-17 weight-500 margin-b10 color-17"
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                    Cogent AI: Real-Time Clinical Documentation Assessment for
                    Enhanced Healthcare Coding.{" "}
                    {/* <span className="financila">financial success.</span> */}
                  </h1>
                  <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b24 colorp">
                    Cogent AI, a Provider Assistant tool, conducts real-time
                    concurrent assessment of clinical documentation within EHR
                    systems, swiftly identifying coding and documentation
                    deficiencies during patient encounters. It evaluates the
                    severity of each patient's condition, aligns clinical
                    documentation with M.E.A.T. criteria for HCC codes, and
                    enhances efficiency and compliance in healthcare coding
                    workflows.
                  </p>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">
                    Advantages
                  </p>
                  <ul>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img
                          src="/assets/images/icons/check1.png"
                          alt=""
                          style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }}
                        />
                      </span>
                      Minimize the time span of HCC code inspection in the
                      patient’s chart.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Tackle coding complexities with precision, leveraging OCR,
                      AI,ML, and NLP.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Provides a searchable database of all past inspections.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Provides a searchable database of all past inspections.
                    </li>
                  </ul>
                  {/* <div

                    className="theme-btn2 margin-t32"
                    data-aos="fade-left"
                    data-aos-duration={1200}
                  >
                    <Link
                      href="/about"
                      className="font-16 weight-700 lineh-26 color font-ks theme-get-tex"
                    >
                      Get Expert Guidance{" "}
                      <img src="/assets/images/icons/arrowright.svg" alt="" />
                    </Link>
                  </div> */}
                </div>
              </div>
            </div>
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
               <div
                className="about-pages-area "
            
              >
                <div className="about-textarea">
                  <span className="font-18 font-ks lineh26 weight-500 color34 margin-b d-inline-block" style={{marginTop:"-20px"}}>
                    <div
                      className="theme-btn2 margin-t32"
                      data-aos="fade-left"
                      data-aos-duration={1200}
                      style={{marginTop:"40px"}}
                    >
                      <div className="font-30 weight-700 lineh-26 color font-ks theme-get-tex " style={{width:"646px"}}>
                        Sedate AI{" "}
                        {/* <img src="/assets/images/icons/arrowright.svg" alt="" /> */}
                      </div>
                    </div>
                  </span>
                  <h1
                    className="font-lora font-20 lineh-17 weight-500 margin-b20 color-17 "
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                    Enhanced Anesthesia Coding: Sedate AI Ensures ASA Code
                    Precision{" "}
                    {/* <span className="financila">financial success.</span> */}
                  </h1>
                  <p className="about-pera1 font-ks font-16 lineh-26 weight-500 margin-b24 colorp">
                    Sedate AI efficiently identifies essential anesthesia
                    components, ensuring precise ASA code determination from
                    sparse inputs, and adheres to client-specific and common
                    anesthesia procedures. This facilitates acc urate billing
                    and ensures compliance with regulatory requirements,
                    enhancing efficiency and accuracy in anesthesia coding
                    workflows.
                  </p>
                  <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">
                    Advantages
                  </p>
                  <ul>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Efficiency reduces file processing time.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }}/>
                      </span>
                      Secure channels fortify data protection.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Efficient tracking streamlines file oversight.
                    </li>
                    <li className="font-ks font-16 lineh-16 weight-600 color-17">
                      <span>
                        <img src="/assets/images/icons/check1.png" alt=""  style={{
                            background: "#060505",
                            borderRadius: "50%",
                            padding: "3px",
                            marginRight: "5px",
                          }} />
                      </span>
                      Holistic overview fosters proactive management.
                    </li>
                  </ul>
                  {/* <div
                    className="theme-btn2 margin-t32"
                    data-aos="fade-left"
                    data-aos-duration={1200}
                  >
                    <Link
                      href="/about"
                      className="font-16 weight-700 lineh-26 color font-ks theme-get-tex"
                    >
                      Get Expert Guidance{" "}
                      <img src="/assets/images/icons/arrowright.svg" alt="" />
                    </Link>
                  </div> */}
                </div>
              </div>
            </div>
           
          </div>
        </div>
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

          <div className="contact2-section-area section-padding5" style={{marginTop:"124px"}}>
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
                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Contuct Us  
                </span>
                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                  Get in touch with us today
                </h1>
              </div>
            </div>
          </div>
          <div
            className="col-lg-12"
            data-aos="fade-right"
            data-aos-duration={1000}
          >
            <div className="contact2-all-contact">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="contact2-maincontact">
                    <h1 className="font-24 font-outfit lineh-24 color-17 weight-600 margin-b">
                      Send Us A Message 
                    </h1>
                    <p className="font-16 font-outfit lineh-26 weight-400 color-15 margin-b24">
                      Our response time is within 30 minutes during business
                      hours
                    </p>
                    <div className="contact-from-area">
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="text" placeholder="First Name" value={inputValue.first_name}  id="first_name" name="first_name"  onChange={handleChange}/>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="text" placeholder="Last Name" id="last_name" name="last_name" value={inputValue.last_name}  onChange={handleChange} />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="number" placeholder=" Phone Number" id="phone_number" name="phone_number" value={inputValue.phone_number}  onChange={handleChange} />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="first-input">
                            <input type="email" placeholder="Email Address" id="email" name="email" value={inputValue.email}  onChange={handleChange} />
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
                          </div>
                        </div>
                        
                        <div className="col-lg-12">
                          <div
                            className="theme-btn4 margin-t32 margn-left"
                            data-aos="fade-left"
                            data-aos-duration={1200}
                          >
                            <button   onClick={() => formSubmit()}                       
                              className="schedule_btn theme-btn5 font-outfit font-16  weight-700 "
                            >
                              {btnTitle}
                              <span className="ml-10">
                                <i className="fa-solid fa-arrow-right-long" />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    className="contact-padding"
                    data-aos="fade-right"
                    data-aos-duration={1000}
                  >
                    <div className="contact2-auhtor-section margin-b20">
                      <div className="clock-area">
                        <img src="/assets/images/icons/clock1.svg" alt="" />
                      </div>
                      <div className="contact-location">
                        <h1 className="font-20 f lineh-24 color-17 weight-500 margin-b">
                          Mailing Address
                        </h1>
                      <p className="font-17 font-outfit lineh-24 color-17 weight-600 ">US Address</p>
                        <p className="font-outfit font-16 lineh-26 color-17 weight-400 margin-b15 ">
                        1007 N Orange St. 4th Floor Ste.
                          1382<br /> Wilmington, New Castle, DE- 19801  
                          {/* 8708 Technology Forest Pl Suite 125 -G, The <br />{" "}
                          Woodlands, TX 77381 */}
                        </p>
                        <p className="font-17 font-outfit lineh-24 color-17 weight-600 ">India Address</p>
                        <p className="font-outfit font-16 lineh-26 color-17 weight-400 ">
                        Flat No: 4, Vallalar Street, Pallikaranai, Chennai,<br /> Tamil Nadu- 600100
                         
                        </p>
                      </div>
                      
                    </div>
                  
                  </div>
                  <div
                    className="contact-padding margin-t"
                    data-aos="fade-right"
                    data-aos-duration={1200}
                  >
                    <div className="contact2-auhtor-section contact-phonr-bg">
                      <div className="clock-area">
                        <img src="/assets/images/icons/phone4.svg" alt="" />
                      </div>
                      <div className="contact-location">
                        <h1 className="font-20 font-outfit lineh-24 color weight-600 margin-b">
                          Call or text
                        </h1>
                        <p className="font-outfit font-16 lineh-26 color weight-400 ">
                          <Link href="/tel:123-456-7890" className="color">
                          +1 (302) 956-4566
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="contact-padding margin-t"
                    data-aos="fade-right"
                    data-aos-duration={1400}
                  >
                    <div className="contact2-auhtor-section">
                      <div className="clock-area">
                        <img src="/assets/images/icons/email3.svg" alt="" />
                      </div>
                      <div className="contact-location">
                        <h1 className="font-20 font-outfit lineh-24 color-17 weight-600 margin-b">
                          Email us today
                        </h1>
                        <p className="font-outfit font-16 lineh-26 color-17 weight-400 ">
                          <Link
                            href="/mailto:info@taxvice.com"
                            className="color-17"
                          >
                           contact@encipherhealth.com
                          </Link>
                        </p>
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
          <Cta3/>
        </div>
      </Layout>
      <Toaster open={toasterOpen} setOpen={setToasterOpen} message={toasterMessage} condition={toasterCondition}/>

    </>
  );
}
