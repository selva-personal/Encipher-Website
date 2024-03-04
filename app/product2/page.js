"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Service13 from "@/components/sections/Service13";
import Certificate from "@/components/sections/Certificate"
import Link from "next/link";
import { sendMessagePost } from "../../app/ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import CounterUp from "@/components/elements/CounterUp";
export default function Home() {
  // const [inputValue, setInputValue] = useState({
  //   first_name: "",
  //   last_name: "",
  //   email: "",
  //   phone_number: "",
  //   message: "",
  // });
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
      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Products"
        img="/"
      >
        <div>
          <div className="about-section-area section-padding14 section-area-mobile" style={{marginBottom:'120px'}}>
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
                        src="/assets/images/icons1/anesthesiafileview.png"
                        alt=""
                        className="about-img"
                      />
                      <img
                        src="/assets/images/elementor/elementor4.png"
                        alt=""
                        className="elementor-4"
                      />
                    </div>
                    <div
                    style={{display:'flex',justifyContent:'center'}}
                      className="about2-img"
                      data-aos="fade-up"
                      data-aos-duration={1200}
                    >
                      <img
                        src="/assets/images/icons1/Frame 16.png"
                        alt=""
                        className="about-img2 aniamtion-key-2"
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
                            Sedate AI
                          </div>
                        </div>
                      </div>
                      <h1
                        className="font-lora font-22 lineh-17 weight-500 margin-b24 color-17"
                        data-aos="fade-left"
                        data-aos-duration={1000}
                      >
                        Enhanced Anesthesia Coding: Sedate AI Ensures ASA Code
                        Precision
                      </h1>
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






        


          
          <div className="works11-section-area section-padding8" style={{paddingTop:'70px 0 70px'}}>
                <div className="container">
                    <div className="row">
                    <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center margin-b60">
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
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
              <div className="case-study-header text-center margin-b60" style={{marginBottom:'61px'}}>
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                <p className="font-outfit  lineh-52 color-17" 
                style={{
                  fontSize:'20px'
                }}>
                <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"> <b   style={{display:'inline-block',marginRight:'3px'}}> Utilizing Technology for Efficient HCC Inspection:</b>Efficient HCC code inspection. AI, OCR, and NLP simplify chart validation, reducing complexity and time spent. Access a searchable database for past inspections. Automate chart validation for precision.</p>

                </p>
              </div>
            </div>
          </div>
                    <div className="row" style={{display:'flex',justifyContent:'space-between'}}>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav1 text-center">
                                <div className="work-iconarea " style={{background:"rgb(79 186 205)"}}>
                                    <img src="/assets/images/icons/Outline.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">1</h1>
                                </div>
                                <div className="work-textarea " style={{height:'143px'}}>
                                    <img src="/assets/images/elementor/Polygon 25 .png" alt="" className="plygon1 ts" />
                                    
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts  hoverbenifit" style={{fontSize:'14px',marginBottom:'0px'}}> Efficiency reduces file processing time</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1200} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav2 text-center">
                                <div className="work-iconarea" style={{background:"#860DCC"}}>
                                    <img src="/assets/images/icons/password.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">2</h1>
                                </div>
                                <div className="work-textarea" style={{height:'143px'}}>
                                    <img src="/assets/images/elementor/Polygon 24.png" alt="" className="plygon1 ts" />
                                 
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{fontSize:'14px',marginBottom:'0px'}}>Secure channels fortify data protection</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav4 text-center">
                                <div className="work-iconarea"  style={{background:"#2736FF"}}>
                                    <img src="/assets/images/icons/data-security.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">3</h1>
                                </div>
                                <div className="work-textarea" style={{height:'143px'}}>
                                    <img src="/assets/images/elementor/Polygon 21.png" alt="" className="plygon1 ts" />
                                   
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{fontSize:'14px',marginBottom:'0px'}}> Efficient tracking streamlines file oversight</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1400} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav3 text-center">
                                <div className="work-iconarea" style={{background:"#360182"}}>
                                    <img src="/assets/images/icons/Layer 13.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">4</h1>
                                </div>
                                <div className="work-textarea"  style={{height:'143px'}}>
                                    <img src="/assets/images/elementor/Polygon 22.png" alt="" className="plygon1 ts" />
                                
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{fontSize:'14px',marginBottom:'0px'}}>Holistic overview fosters proactive management</p>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
              
            </div>  










           {/* <div className="works11-section-area section-padding8">
                <div className="container">
                <div className="row">
                    <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center margin-b60">
                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span>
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
              <div className="case-study-header text-center margin-b60" style={{marginBottom:'61px'}}>
                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span>
                <p className="font-outfit  lineh-52 color-17" 
                style={{
                  fontSize:'20px'
                }}>
                <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"> <b   style={{display:'inline-block',marginRight:'3px'}}> Utilizing Technology for Efficient HCC Inspection:</b>Efficient HCC code inspection. AI, OCR, and NLP simplify chart validation, reducing complexity and time spent. Access a searchable database for past inspections. Automate chart validation for precision.</p>

                </p>
              </div>
            </div>
          </div>


                    <div className="row">
                        <div className="col-lg-6 m-auto">
                            <div className="work11-header text-center margin-b60">
                            
                                <h1 className="font-outfit font-40 lineh-52 weight-600 colorhp11 text-capitalize"> Why Choose Sedate AI</h1>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav1 text-center">
                                <div className="work-iconarea " style={{background:"#6BBDCB"}}>
                                    <img src="/assets/images/icons/Outline.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">1</h1>
                                </div>
                                <div className="work-textarea " >
                                    <img src="/assets/images/elementor/Polygon 121.png" alt="" className="plygon1 ts" />
                                    
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts " style={{color:'black'}}>Efficiency reduces file processing time</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1200} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav2 text-center">
                                <div className="work-iconarea" style={{background:"#860DCC"}}>
                                    <img src="/assets/images/icons/password.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">2</h1>
                                </div>
                                <div className="work-textarea">
                                    <img src="/assets/images/elementor/b2.png" alt="" className="plygon1 ts" />
                                 
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{color:'black'}}> Secure channels fortify data protection</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav4 text-center">
                                <div className="work-iconarea"  style={{background:"#2736FF"}}>
                                    <img src="/assets/images/icons/data-security.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">3</h1>
                                </div>
                                <div className="work-textarea">
                                    <img src="/assets/images/elementor/b4.png" alt="" className="plygon1 ts" />
                                   
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{color:'black'}}> Efficient tracking streamlines file oversight</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1400} data-aos-easing="linear">
                            <div className="work-iimigrationarea workimmigration backhav3 text-center">
                                <div className="work-iconarea" style={{background:"#360182"}}>
                                    <img src="/assets/images/icons/Layer 13.svg" alt="" />
                                </div>
                                <div className="work-border keyframe5">
                                </div>
                                <div className="points">
                                    <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">4</h1>
                                </div>
                                <div className="work-textarea"  >
                                    <img src="/assets/images/elementor/b3.png" alt="" className="plygon1 ts" />
                                
                                    <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts" style={{color:'black'}}>Holistic overview fosters proactive management</p>
                                </div>
                            </div>
                        </div>
                        
                    </div>






                      <div className="row">
                          <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                              <div className="work-iimigrationarea workimmigration text-center">
                                  <div className="work-iconarea">
                                      <img src="/assets/images/icons/Outline.svg" alt="" />
                                  </div>
                                  <div className="work-border keyframe5">
                                  </div>
                                  <div className="points">
                                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">1</h1>
                                  </div>
                                  <div className="work-textarea">
                                      <img src="/assets/images/elementor/EH Arrow.png" alt="" className="plygon1 ts" />
                                      
                                      <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">Efficiency reduces file processing time</p>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1200} data-aos-easing="linear">
                              <div className="work-iimigrationarea workimmigration text-center">
                                  <div className="work-iconarea">
                                      <img src="/assets/images/icons/password.svg" alt="" />
                                  </div>
                                  <div className="work-border keyframe5">
                                  </div>
                                  <div className="points">
                                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">2</h1>
                                  </div>
                                  <div className="work-textarea">
                                      <img src="/assets/images/elementor/EH Arrow.png" alt="" className="plygon1 ts" />
                                      
                                      <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"> Secure channels fortify data protection</p>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1400} data-aos-easing="linear">
                              <div className="work-iimigrationarea workimmigration text-center">
                                  <div className="work-iconarea">
                                      <img src="/assets/images/icons/data-security.svg" alt="" />
                                  </div>
                                  <div className="work-border keyframe5">
                                  </div>
                                  <div className="points">
                                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">3</h1>
                                  </div>
                                  <div className="work-textarea">
                                      <img src="/assets/images/elementor/EH Arrow.png" alt="" className="plygon1 ts" />
                                    
                                      <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts">Efficient tracking streamlines file oversight</p>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-3 col-md-5" data-aos="fade-up" data-aos-duration={1000} data-aos-easing="linear">
                              <div className="work-iimigrationarea workimmigration text-center">
                                  <div className="work-iconarea">
                                      <img src="/assets/images/icons/Layer 13.svg" alt="" />
                                  </div>
                                  <div className="work-border keyframe5">
                                  </div>
                                  <div className="points">
                                      <h1 className="point font-20 lineh-18 weight-600 color-h12 font-outfit">4</h1>
                                  </div>
                                  <div className="work-textarea">
                                      <img src="/assets/images/elementor/EH Arrow.png" alt="" className="plygon1 ts" />
                                  
                                      <p className="font-outfit font-16 lineh-26 weight-400 colorhp12 ts"> Holistic overview fosters proactive management</p>
                                  </div>
                              </div>
                          </div>
                      </div>
                </div>
           
            </div>   */}
  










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
                    style={{ color: "black" }}
                  >
                    Utilizing Technology for Efficient HCC Inspection
                  </h1>
                  <p
                    className="font-outfit font-16 lineh-26 weight-400 color-21 margin-b"
                    style={{ color: "gray" }}
                  >
                    Secure channels bolster data protection. Efficient tracking
                    streamlines oversight. Holistic overview fosters proactive
                    management. Harnessing the power of technology to safeguard
                    data and optimize operations in a rapidly evolving digital
                    landscape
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
                            style={{ color: "black" }}
                          >
                            <div  style={{display:"flex", flexDirection:"row"}}>
                         <div>   <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                           <div> Efficiency reduces file processing time.</div>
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
                            style={{ color: "black" }}
                          >
                         <div  style={{display:"flex", flexDirection:"row"}}> 
                          <div>
                          <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span>
                          </div>
                          <div> Secure channels fortify data protection.</div></div>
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
                            style={{ color: "black" }}
                          >
                          <div  style={{display:"flex", flexDirection:"row"}}>
                          <div> <span className="ts">
                              <i className="fa-solid fa-check" />
                            </span></div>
                          <div>  Efficient tracking streamlines file oversight.</div>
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
                            style={{ color: "black" }}
                          >
                            <div style={{display:"flex", flexDirection:"row"}}>
                              <div>
                                <span className="ts">
                                  <i className="fa-solid fa-check" />
                                </span>
                              </div>
                              <div>
                                {" "}
                                Holistic overview fosters proactive management{" "}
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
            <img
              src="/assets/images/elementor/elementor77.png"
              alt=""
              className="elementors77"
            />
          </div> */}

<div className="counter3-area section-padding7  ">
            <div className="container">
            <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center" style={{marginBottom:'60px'}}>  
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
                            src="/assets/images/meat/sedate11.gif"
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
                            src="/assets/images/meat/sedate22.gif"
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
                            src="/assets/images/meat/sedate33.gif"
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
                            src="/assets/images/meat/sedate44.gif"
                            alt=""
                            className="imghover w-100 h-100"
                            style={{}}
                          />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Certificate/>



          <div className="case-study-scetion-area " style={{backgroundImage:'none',marginBottom:'60px'}}>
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
                  style={{ marginTop: "10px" }}
                >
                  <div className="case-study-header text-center margin-b60">
                    {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      View Our Blogs
                    </h1>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-4">
                  <div className="single-portfolio singlecase">
                    <div className="portfolio-images singleportfolio">
                      <img
                        src="/assets/images/sectionimg/case-img1.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea">
                      <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                        <a className="color-17">
                          AI Advancements in Revenue Cycle Management
                        </a>
                      </h1>
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        AI integration transforms healthcare, driving efficiency
                        and precision.{" "}
                      </p>
                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          AI is significantly improving the accuracy and
                          efficiency of this process.
                        </p>
                        <Link
                          href="/blog/1"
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
                        src="/assets/images/sectionimg/case-img2.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea">
                      <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                        <a className="color-17">
                          ICD-10: What Medical Coders Need to Know
                        </a>
                      </h1>
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        WHO introduced ICD-10, replacing ICD-9 for
                        classification needs.{" "}
                      </p>
                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          Alphanumeric coding enhances specificity in medical
                          classification.
                        </p>
                        <Link
                          href="/blog/2"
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
                        src="/assets/images/sectionimg/case-img3.png"
                        alt=""
                      />
                    </div>
                    <div className="portfolio-textarea">
                      <h1 className="font-24 weight-600 font-outfit lineh-24 color-17 margin-b14">
                        <a className="color-17">
                          How ENCIPHER AI Ensures Healthcare Law Compliance
                        </a>
                      </h1>
                      <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                        Tech transfer, compliance vital for modern healthcare's
                        integrity.{" "}
                      </p>
                      <div className="portfolio-visible-textarea margin-t">
                        <p className="font-outfit weight-400 color-17 lineh-26 font-16">
                          At the heart of this transition is the location of the
                          health index.
                        </p>
                        <Link
                          href="/blog/3"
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



          <div>
          <div>
          <div
            className="contact2-section-area section-padding5"
           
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
                    <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                      Contuct Us
                    </span>
                    <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
                      Get In Touch With Us Today
                    </h1>
                  </div>
                </div>
              </div>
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

          {/* <div
            className="contact2-section-area section-padding5"
            id="Form_contact_us"
          >
            <img
              src="/assets/images/icons2/halfcircle.png"
              alt=""
              className="elementor14 aniamtion-key-1"
            />
              <div>
          <div className="contcatinner2-scetio-area section-padding5">
            <div className="container">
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
                        </div> */}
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
                        {/* <div className="col-lg-12">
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
                                <div className="contact5-btn5 margin-t32 text-left">
                                  <button

                                    className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5"
                                    type="submit"
                                    style={{background: "inear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)"}}

                                    onClick={() => formSubmit()}
                                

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
                              <p>US Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 margin-b20 ">
                                1007 N Orange St. 4th Floor Ste. 1382
                                Wilmington,
                                <br /> New Castle, DE- 19801
                              </p>
                              <p>India Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                                Flat No: 4, Vallalar Street, 
                                Pallikaranai, Chennai,
                                <br />
                                Tamil Nadu- 600100
                              </p>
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
                            <p className="font-17 font-outfit lineh-24 color-17 weight-600 ">
                              USA Address
                            </p>
                            <p className="font-outfit font-16 lineh-26 color-17 weight-400 margin-b15 ">
                              1007 N Orange St. 4th Floor Ste. 1382
                              <br /> Wilmington, New Castle, DE- 19801 */}
                              {/* 8708 Technology Forest Pl Suite 125 -G, The <br />{" "}
                          Woodlands, TX 77381 */}
                            {/* </p>
                            <p className="font-17 font-outfit lineh-24 color-17 weight-600 ">
                              India Address
                            </p>
                            <p className="font-outfit font-16 lineh-26 color-17 weight-400 ">
                              Flat No: 4, Vallalar Street, Pallikaranai,
                              Chennai,
                              <br /> Tamil Nadu- 600100
                            </p>
                          </div>
                        </div>
                      </div> */}
                      {/* <div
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
                              <Link href="*" className="color">
                                +1 (302) 956-4566
                              </Link>
                            </p>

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

                      {/* <div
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
                              <Link href="*" className="color-17">
                                contact@encipherhealth.com
                              </Link>
                            </p>
                          </div>
                        </div>
                      </div> */}
                         {/* <div className="contact-padding margin-t ">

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
              </div> */}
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
            {/* </div> */}
          {/* </div> */}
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
        {/* </div>
            <img
              src="/assets/images/icons2/line1(1).png"
              className="elementor13"
              alt=""
            />
          </div> */}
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
          {/* <Cta3 /> */}
          <div className="events_main_container  case-study-scetion-area " style={{ display:'flex' ,justifyContent:'center',backgroundImage:'none'}}>
        {/* <div className="container"> */}
          <div className="row container" style={{padding:'10px 0px', display:'flex' ,justifyContent:'center'}}>
          <div className="col-lg-6 events_container"
                 data-aos="fade-right"
                 data-aos-duration={1000}
                >
                  <div className="cta5-auhtor6-area">
                    <h1 className="font-outfit font-26 lineh-52 color weight-600 margin-b text-capitalize events-title">
                    Find us at the next conference
                    </h1>
                   <div className="d-flex">
                    <div className="events_dot_logo">
                    <img src="/assets/images/events/favorite.png" alt="" />

                    </div>
                   <div>
                   <p className="font-outfit font-22 lineh-38 weight-500 events-heading">
                    HIMSS24
                    </p>
                    {/* <p className="font-outfit font-20 lineh-38 weight-500 events-visit">
                    Non-exhibiting visit
                    </p> */}
                    <p className="font-18 font-outfit color-events-address weight-500">Booth #686, March 11 – 15, 2024&nbsp; <span className="hypen-color-events">|</span>&nbsp; Orlando, FL, USA</p>
                   </div>
                   </div>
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
                    <p className="font-18 font-outfit color-events-address weight-500">March 17 – 19, 2024   &nbsp; <span className="hypen-color-events">|</span>&nbsp; Nashville, TN, USA</p>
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
                  Unlock the future of healthcare coding with our AI-driven Risk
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
                      value={inputValue.email}
                      id="email"
                      name="email"
                      onChange={handleChange}
                    />
                  </div>
                  <div
                    className="theme5-btn"
                    style={{ display: "flex", height: "49px" }}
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
        <img
          src="/assets/images/elementor/elementor13.png"
          alt=""
          className="elementor-13"
        />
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
