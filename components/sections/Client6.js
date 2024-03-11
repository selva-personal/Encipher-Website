"use client"
// import { useClient } from 'next/client';
import Link from "next/link";
import { useEffect, useState } from 'react';


export default function Client6() {
  const [gifSrc, setGifSrc] = useState("/assets/images/meat/M 2.gif");


  useEffect(() => {
    const timer = setTimeout(() => {
      setGifSrc('/assets/images/meat/M.png');
    }, 5000); // Change the GIF after 5 seconds (5000 milliseconds)

    // Clear the timer on unmount to avoid memory leaks
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div className="client10-section-area " style={{backgroundColor:"#F5F6FE"}}>
        <div className="container">
          
          <div
            className="blog-11-section-area  margin-b30"
           
          >
            <div className="column align-items-center">
              
              <div
                className="col-lg-12"
                data-aos="fade-center"
                data-aos-duration={800}
              >
                {/* <div
                  className="about-2-textarea"
                  style={{ textAlign: "center" }}
                >
                  <h1
                    className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                    data-aos="fade-left"
                    data-aos-duration={1000}
                  >
                   M.E.A.T. Validation
                  </h1>
                </div> */}
              </div>
            </div>
            <div className="container">
            <div className="row" style={{marginTop:'42px',marginBottom:'36px'}}>
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{marginTop:"30px"}}
            >
              <div className="case-study-header text-center ">
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">
               MEAT Validation
                </h1>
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
              <div className="case-study-header text-center " >
             
                <p className="font-outfit  lineh-52 color-17" 
                style={{
                  fontSize:'20px'
                }}>
               Encipherhealth performs a retrospective examination of clinical notes, diagnostic imagery, and specialist reports associated with every patient interaction.
                </p>
              </div>
            </div>
          </div> */}
          <div className="row">
            <div
              className="col-lg-12"
              data-aos="fade-down"
              data-aos-duration={800}
              style={{}}
            >
              <div className="case-study-header text-center margin-b60" style={{marginBottom:'30px'}}>
                {/* <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">
                  Case Study
                </span> */}
               <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
               Encipherhealth validates the M.E.A.T. criteria and detects
                      Clinical Documentation Improvement (CDI) prospects in
                      accordance with CMS guidelines. This entire procedure is
                      accomplished in less than 5 minutes daily, simplifying a
                      traditionally outsourced and time-intensive undertaking.
                  {/* We believe that informed clients make
                  better financial decisions. As <br /> part of our service,
                  we'll provide educational resources and <br /> workshops to
                  help you enhance your financial knowledge. */}
                </p>
              </div>
            </div>
          </div>
              <div className="row">
                {/* <div
                  className="col-lg-6 col-md-6"
                  data-aos="zoom-in"
                  data-aos-easing="linear"
                  data-aos-duration={1000}
                  // style={{paddingTop:"80px"}}
                  style={{display:"flex", alignItems:"center"}}
                >
                  <div className="works9-boxarea margin-b30">
                    <div
                      className="works-author-icon margin-b24"
                      style={{ display: "flex", justifyContent: "center" }}
                    >
                      <h1
                        className=" weight-600 lineh-40  color font-outfit"
                        style={{ marginLeft: "-21px", color:"black" ,fontSize:'32px'}}
                      >
                        M.E.A.T. Validation
                      </h1>
                    </div>
                    <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b" style={{color:"#676A72"}}>
                      Encipherhealth performs a retrospective examination of
                      clinical notes, diagnostic imagery, and specialist reports
                      associated with every patient interaction.
                    </p>
                    <p
                      className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b"
                      style={{ marginTop: "10px", color:"#676A72" }}
                    >
                      {" "}
                      Encipherhealth validates the M.E.A.T. criteria and detects
                      Clinical Documentation Improvement (CDI) prospects in
                      accordance with CMS guidelines. This entire procedure is
                      accomplished in less than 5 minutes daily, simplifying a
                      traditionally outsourced and time-intensive undertaking.
                    </p>
                    <p
                      className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b"
                      style={{ marginTop: "10px" }}
                    >
                      {" "}
                   
                    </p>
                  </div>
                </div> */}

                <div
                  className="col-lg-6"
                  data-aos="fade-left"
                  data-aos-duration={1000}
                  style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%'}}
                >
                  <div className="blogsection-divided">
                    <div className="row align-items-center">
                      <div className="col-lg-12 col-md-12">
                        <div className="blog-divided1 margin-b20" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                        
                          <img
                            src={gifSrc}
                            alt=""
                            className="  h-100"
                            style={{width:'96%'}}
                          />
                        
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="worksall-section-area">
            <img
              src="/assets/images/elementor/elementor67.png"
              alt=""
              className="elementors67"
            />
            <div className="row">
              <div
                className="col-lg-3"
                data-aos="zoom-in"
                data-aos-duration={1000}
                data-aos-easing="linear"
              >
                <div className="client10-boxarea text-center">
                  <div className="client10-icon margin-b20 ts">
                    <img
                      src="/assets/images/elementor/elementor64.png"
                      alt=""
                      className="elemnetors64 keyframe3"
                    />
                    <div className="service10-icon ts">
                      <img
                      style={{height:"50px"}}
                        src="/assets/images/icons1/add-friend_8337003.png"
                        alt=""
                        className="ts"
                      />
                    </div>
                    <div className="numbericon ts">
                      <p className="font-16 lineh-24 font-outfit weight-700 color r ts">
                        1
                      </p>
                    </div>
                  </div>
                  <div
                    className="font-outfit font-20 lineh-20 weight-600 font-outfit colorhp3 ts d-inline-block margin-b"
                  >
                   Monitor
                  </div>
                  <p className="font-outfit font-16 lineh-26 weight-500 font-outfit color-p10 ts">
                  Continuous observation of a patient's  <br />
                  health status and vital signs.
                  </p>
                </div>
              </div>
              <div
                className="col-lg-3"
                data-aos="zoom-out"
                data-aos-duration={1200}
                data-aos-easing="linear"
              >
                <div className="client10-boxarea text-center positionboxarea">
                  <div className="client10-icon margin-b20 ts">
                    <img
                      src="/assets/images/elementor/elementor64.png"
                      alt=""
                      className="elemnetors64 keyframe3"
                    />
                    <div className="service10-icon ts">
                      <img
                      style={{height:"45px"}}
                        src="/assets/images/icons1/search_3281188.png"
                        alt=""
                        className="ts"
                      />
                    </div>
                    <div className="numbericon ts">
                      <p className="font-16 lineh-24 font-outfit weight-700 color r ts">
                        2
                      </p>
                    </div>
                  </div>
                <div
                    className="font-outfit font-20 lineh-20 weight-600 font-outfit colorhp3 ts d-inline-block margin-b"
                  >
                   Evaluate
                  </div>
                  <p className="font-outfit font-16 lineh-26 weight-500 font-outfit color-p10 ts">
                  Analysis and interpretation of clinical  <br />
                  data to assess the effectiveness of interventions.    
                  </p>
                </div>
              </div>
              <div
                className="col-lg-3"
                data-aos="zoom-in"
                data-aos-duration={1400}
                data-aos-easing="linear"
              >
                <div className="client10-boxarea text-center">
                  <div className="client10-icon margin-b20 ts">
                    <img
                      src="/assets/images/elementor/elementor64.png"
                      alt=""
                      className="elemnetors64 keyframe3"
                    />
                    <div className="service10-icon ts">
                      <img
                      style={{height:"50px"}}
                        src="/assets/images/icons1/target_4676092.png"
                        alt=""
                        className="ts"
                      />
                    </div>
                    <div className="numbericon ts">
                      <p className="font-16 lineh-24 font-outfit weight-700 color r ts">
                        3
                      </p>
                    </div>
                  </div>
                  <div
                    className="font-outfit font-20 lineh-20 weight-600 font-outfit colorhp3 ts d-inline-block margin-b"
                  >
                   Assessment
                  </div>
                  <p className="font-outfit font-16 lineh-26 weight-500 font-outfit color-p10 ts">
                  Comprehensive gathering of medical  <br />
                  history and symptoms to understand patient needs.
                  </p>
                </div>
              </div>
              <div
                className="col-lg-3"
                data-aos="zoom-in"
                data-aos-duration={1600}
                data-aos-easing="linear"
              >
                <div className="client10-boxarea text-center positionboxarea">
                  <div className="client10-icon margin-b20 ts">
                    <img
                      src="/assets/images/elementor/elementor64.png"
                      alt=""
                      className="elemnetors64 keyframe3"
                    />
                    <div className="service10-icon ts">
                      <img
                      style={{height:"50px"}}
                        src="/assets/images/icons1/medical_3079219.png"
                        alt=""
                        className="ts"
                      />
                    </div>
                    <div className="numbericon ts">
                      <p className="font-16 lineh-24 font-outfit weight-700 color r ts">
                        4
                      </p>
                    </div>
                  </div>
                  <div
                    className="font-outfit font-20 lineh-20 weight-600 font-outfit colorhp3 ts d-inline-block margin-b"
                  >
                   Treatment
                  </div>
                  <p className="font-outfit font-16 lineh-26 weight-500 font-outfit color-p10 ts">
                  Implementation of medical interventions  <br />
                  to address health issues or manage symptoms.
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
}
