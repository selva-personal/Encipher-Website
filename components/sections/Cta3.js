"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { subscribePost } from "../../app/ApiService/apiservice";
import Toaster from "../toaster/page";

export default function Cta3() {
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
      <div className="events_main_container   " style={{ display:'flex' ,justifyContent:'center',background:'#F5F6FE'}}>
        {/* <div className="container"> */}
          <div className="row container" style={{padding:'10px 0px', display:'flex' ,justifyContent:'center'}}>
          <div className="col-lg-6 events_container"
                 data-aos="fade-right"
                 data-aos-duration={1000}
                //  style={{border:"1px solid #1a237e"}}
                >
                  <div className="cta5-auhtor6-area">
                    <h1 className="font-outfit font-26 lineh-52 color weight-600 margin-b text-capitalize events-title">
                    Find us at the next conference
                    </h1>
                   <div className="d-flex">
                    <div className="events_dot_logo2">
                    <img src="/assets/images/events/favorite.png" alt="" />

                    </div>
                   <div>
                   <p className="font-outfit font-22 lineheight_10 weight-500 events-heading">
                    HIMSS24
                    </p>
                    {/* <p className="font-outfit font-20 lineh-38 weight-500 events-visit">
                    Non-exhibiting visit
                    </p> */}
                    <p className="font-18 font-outfit color-events-address weight-500">Booth #686, March 11<sup>th</sup> – 15<sup>th</sup>, 2024&nbsp; <span className="hypen-color-events">|</span>&nbsp; Orlando, FL, USA</p>
                   </div>
                   </div>
                  </div>
                  <div className="cta5-auhtor6-area events-2">
                  <div className="d-flex">
                    <div className="events_dot_logo">
                    <img src="/assets/images/events/favorite.png" alt="" />

                    </div>
                   <div>
                    <p className="font-outfit font-22 lineheight_38 weight-500 color-21 events-heading">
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
                  Unlock the future of healthcare coding with our AI-driven Risk
                  Adjustment Solutions. Let us simplify your ICD-10 and HCC
                  coding challenges!
                </p>
              </div>
              <div className="cta2-from-area form-align-cta" style={{display:'flex',flexDirection:'column'}}>
                <form onSubmit={formSubmit}>
                  <div className="input1-area">
                    <input
                    required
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
                    style={{ display: "flex", height: "46px" }}
                  >
                    <button className="font-16 weight-700 lineh-16 color font-outfit" >
                      {btnTitle}
                      <span className="ml-10">
                        <i className="fa-solid fa-arrow-right-long" />
                      </span>
                    </button>
                  </div>
                </form>
                {/* {error===true ? <label style={{color:'rgb(225 224 224)',marginLeft:'1.5pc'}}>{errormsg} </label>:""} */}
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
      {/* <div className="cta2-section-area section-padding7">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="fade-right"
              data-aos-duration={1000}
            >
              <div className="cta2-textarea">
                <h1 className="font-outfit font-44 lineh-52 color weight-600 margin-b">
                  Don't Miss Out on Important News and Insights
                </h1>
                <p className="font-outfit font-16 lineh-26 weight-400 color">
                  Unlock the future of healthcare coding with our AI-driven Risk
                  Adjustment Solutions. Let us simplify your ICD-10 and HCC
                  coding challenges!
                </p>
              </div>
            </div>
            <div className="col-lg-2" />
            <div
              className="col-lg-4"
              data-aos="fade-left"
              data-aos-duration={1000}
            >
              <div className="cta2-from-area">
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
                    style={{ display: "flex", height: "58px" }}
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
        </div>
        <img
          src="/assets/images/elementor/elementor13.png"
          alt=""
          className="elementor-13"
        />
      </div> */}
      {/* <Toaster open={toasterOpen} setOpen={setToasterOpen} message={toasterMessage} condition={toasterCondition}/> */}
    </>
  );
}
