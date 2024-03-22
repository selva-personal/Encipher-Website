"use client";
// import {leaveaReplay} from "../ApiService/apiservice";
import { leaveaReplay,BlogComments } from "../../ApiService/apiservice";
// import Layout from "@/components/layout/Layout";
import VideoPopup from "@/components/elements/VideoPopup";
import Toaster from "@/components/toaster/page";
// import Toaster from "../../components/toaster/page";
import data from "@/util/blog.json";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Cta3 from "@/components/sections/Cta3";
import { UserOutlined } from "@ant-design/icons";
import moment from "moment";
import { Button } from "antd";
import Head from "next/head";
import Script from "next/script";
import dynamic from 'next/dynamic';


const Layout = dynamic(() => import('@/components/layout/Layout'), {
  ssr: false
});


export default function BlogDetails() {
  let Router = useParams();
  const [blogPost, setBlogPost] = useState(null);
  const [blogidentify,setBlogidentify]=useState("")
  const [click,setClick]=useState(false)
  const id = Router.id;
  const [count,setCount]=useState(0)

  // const filteredOptions = OPTIONS.filter((o) => !selectedItems.includes(o));

  const [inputValue, setInputValue] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    subjectBody: "",
    
  });
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",

    email: "",
    message: "",
    subjectBody: "",
  });
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [coments,setComents]=useState([])
  const [comentssetup,setComentssetup]=useState(false)
  const [toasterMessage, setToasterMessage] = useState(
    "Send message Sucessfully"
  );

  const [btnTitle, setBtnTitle] = useState("Submit");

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
      if (key!=="subjectBody" && !inputValue[key]) {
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
      const clientname=/^[a-zA-Z]{1,15}[a-zA-Z0-9._%-]{0,10}/
      if (key === "firstName" && inputValue[key]) {
        if(inputValue[key].length<=20){
          if (!clientname.test(inputValue[key])) {
            formValid = false;
            newErrors[key] = "*invalid first Name";
          }
        }else{
          formValid = false;  
          newErrors[key] = "*valid only 20 characters";
        }
       
      }
     
      if (key === "lastName" && inputValue[key]) {
        if(inputValue[key].length<=20){
        if (!clientname.test(inputValue[key])) {
          formValid = false;
          newErrors[key] = "*invalid last Name";
        }
      }else{
        formValid = false;  
        newErrors[key] = "*valid only 20 characters";
      }
      }
      
      if (key === "phone" && inputValue[key]) {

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
      setBtnTitle("Loading...");
      console.log(blogidentify)
      var result = await leaveaReplay(inputValue,blogidentify);
      if (result?.status == 200) {
        setInputValue({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
          subjectBody: "",
        });
        // setSelectedItems([]);

        setToasterOpen(true);
        setToasterCondition("SUCCESS");
        setToasterMessage("Send Message Sucessfully");
        setBtnTitle("Submit");
        setTimeout(() => {
          clogscomments(blogidentify)
        }, 1000);
      } else {
        setBtnTitle("Submit");
        setToasterOpen(true);
        setToasterCondition("FAILURE");
        setToasterMessage("Send Message Failed");
      }
    }
    console.log(blogidentify)
    setBtnTitle("Submit");
    setErrors(newErrors);
  };
  const clogscomments = async (blogidentify) => {
    console.log(blogidentify)
    var result = await BlogComments(blogidentify);
    if (result?.status == 200) {
      console.log(result)
      console.log(result.data.leaveAReplyResponseDTOList)
   setComents(result.data.leaveAReplyResponseDTOList
    )
   setCount(result.data.count)
    
    } else {
     
    }
    }

  useEffect(()=>{
  setBlogidentify(`${blogPost?.idname}`)
  //  setBlogidentify(blogPost.idname)
  if(comentssetup===true){
    clogscomments(`${blogPost?.idname}`)
  }
   
  },[blogPost])

  // const [inputValue, setInputValue] = useState({
  //   firstName:"",
  //   lastName:"",
  //   email:"",
  //   phone:"",
  //   subjectBody:""
  // });
  // const [toasterOpen, setToasterOpen] = useState(false);
  // const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  // const [toasterMessage, setToasterMessage] = useState("Send message Sucessfully");
  // const [btnTitle, setBtnTitle] = useState("Submit");
  // const handleChange = async (e) => {
  //   const key = e.target.name;
  //   const value = e.target.value;
  //   setInputValue({ ...inputValue, [key]: value });
  // };
  // const formSubmit=async()=>{
  //   if(inputValue.email !="" ){
  //     setBtnTitle("Loading...")
  //     var result  = await leaveaReplay(inputValue);
  //     if(result?.status == 200){
  //       setInputValue({
  //         firstName:"",
  //         lastName:"",
  //         email:"",
  //         phone:"",
  //         subjectBody:"",
  //         message:""
  //       });
  //       setBtnTitle("Submit")
  //       setToasterOpen(true)
  //       setToasterCondition("SUCCESS");
  //       setToasterMessage("Send Message Sucessfully");
  //     }else{
  //       setBtnTitle("Submit")
  //       setToasterOpen(true)
  //       setToasterCondition("FAILURE");
  //       setToasterMessage("Send Message Failed");
  //     }
  //   }
  // }

  useEffect(() => {
    setBlogPost(data.find((data) => data.id == id));
    // setBlogidentify(`${blogPost.idname}`)
    setComentssetup(true)
  }, [id]);

  return (
    <>
    
     
      {blogPost && (
      <>
       <Head>
        <title>hii</title>
        <meta
          name="description"
          content="hiii"
        />
    <link rel="canonical" href={blogPost.metalink}></link>
       <title>{blogPost.metatitile}</title>
        <meta property="og:title" content={blogPost.metatitile}></meta>
        <meta property="og:description" content={blogPost.metadiscription}/>
        <meta property="og:url" content={blogPost.metalink}></meta>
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
      <link rel="canonical" href={blogPost.metalink}></link>
       <title>{blogPost.metatitile}</title>
        <meta property="og:title" content={blogPost.metatitile}></meta>
        <meta property="og:description" content={blogPost.metadiscription}/>
        <meta property="og:url" content={blogPost.metalink}></meta>
        <Layout
          headerStyle={2}
          footerStyle={2}
          breadcrumbTitle={blogPost.title}
        >
          <>
            <div className="blogleft-section-area section-padding5">
              <div className="col-11 m-auto">
                <div className="row">
                  <div className="col-lg-1" />
                  <div className="col-lg-10">
                    <div className="blogleftinner3-area p-0">
                      <img
                        src={`/assets/images/sectionimg/${blogPost.img}`}
                        alt=""
                        className="w-100 innerimg"
                      />
                      <div className="afteralex-area">
                        <div className="alex">
                          {/* <img
                            src="/assets/images/sectionimg/alex1.png"
                            alt=""
                          /> */}
                          <div className="color-29">
                            <div style={{display:"flex"}}>
                              {" "}
                              <div style={{marginRight:"12px"}}>
                                {" "}
                                <UserOutlined />
                              </div>
                              <div>
                                {" "}
                                <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange">
                                  {blogPost.author}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="alex">
                          <img src="/assets/images/icons/daterane.png" alt="" />
                          <div className="font-16 lineh-16 font-ks weight-600 color-29">
                            {blogPost.date}
                          </div>
                        </div>
                        <div className="alex">
                          <img src="/assets/images/icons/tag1.png" alt="" />
                          <div className="color-29">
                            <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange ">
                              Healthcare
                            </p>
                          </div>
                        </div>
                        <div className="alex alex1">
                          <img src="/assets/images/icons/cmnt1.svg" alt="" />
                          <Link href="#blog_details" className="color-29">
                          <p className="font-ks font-16 lineh-24 weight-600 color-29 spaceChange">
                              2 Comments
                            </p>
                          </Link>
                        </div>
                      </div>
                      {/* <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20"> {blogPost.title}</h1> */}
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.paragraph}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question1}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer1}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question2}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer2}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question3}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer3}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question4}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer4}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question5}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer5}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question6}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer6}
                      </p>
                      <h12 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question7}
                      </h12>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer7}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question8}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer8}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question9}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer9}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question10}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer10}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question11}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer11}
                      </p>
                      <h2 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">
                        {" "}
                        {blogPost.question12}
                      </h2>
                      <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                        {blogPost.answer12}
                      </p>

                      <div className="border30" />
                      {/* <img src="/assets/images/sectionimg/blogleftimg2.png" alt="" className="w-100 innerimg" />
                                            <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t32">Organizational
                                                Development And Leadership Consulting</h1>
                                            <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">With years of experience
                                                across a diverse range of industries, we understand the challenges you face. Our proven
                                                track record of delivering results speaks to our commitment to excellence. Whether you're a
                                                startup seeking to disrupt the market or an established corporation looking to streamline
                                                operations, our tailored approach ensures that your unique needs are met.</p> */}
                      {/* <div className="checkservice-area">
                                                <ul>
                                                    <li>
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>Share your expert
                                                            insights, tips, and advice</p>
                                                    </li>
                                                </ul>
                                            </div> */}
                      {/* <div className="checkservice-area">
                                                <ul>
                                                    <li>
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>Detail your
                                                            consulting process and methodology</p>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="checkservice-area">
                                                <ul>
                                                    <li>
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>Include a contact
                                                            form for visitors to submit inquiries</p>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="checkservice-area m-0">
                                                <ul>
                                                    <li>
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>List the industries
                                                            you specialize in and have experience with</p>
                                                    </li>
                                                </ul>
                                            </div> */}
                      {/* <div className="peragraph-pera peragraeabg">
                                                <p className="font-16 font-ks font-16 lineh-26 weight-500 color ts">Don't just take our word for
                                                    it. Explore our case studies to see how we've transformed to be businesses like yours.
                                                    Discover how we've helped companies increase market share, boost a revenues, and enhance
                                                    their competitive edge. Digital Transformation: Leverage technology to transform your
                                                    business and meet evolving customer demands.</p>
                                            </div> */}
                      {/* <div className="row align-items-center">
                                                <div className="col-lg-6">
                                                    <div className="moda-blog-area">
                                                        <div className="modal-img">
                                                            <img src="/assets/images/sectionimg/modalimg1.png" alt="" />
                                                        </div>
                                                        <VideoPopup />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="modal-textarea">
                                                        <h1 className="font-24 font-lora weight-500 color-29 margin-b20">Unleash Your Business
                                                            Potential</h1>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20"> These titles can
                                                            help create a compelling narrative that encourages visitors to explore further
                                                            and engage with your business.</p>
                                                        <div className="checkservice-area">
                                                            <ul>
                                                                <li>
                                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>Business
                                                                        Planning</p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="checkservice-area">
                                                            <ul>
                                                                <li>
                                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>International Business </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div className="checkservice-area">
                                                            <ul>
                                                                <li>
                                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span>Business
                                                                        Finance Planning</p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> */}
                      {/* <div className="border30 borderpadding" /> */}
                      <div
                        className="postsocial-area"
                        style={{ marginBottom: "35px" }}
                      >
                        <div style={{ display: "flex", flexDirection: "row" }}>
                          <div>
                            {" "}
                            <p className="font-ks fon-16 lineh-16 weight-600 color-29">
                              Tags:
                            </p>
                          </div>

                          <div>
                            <div
                              className="font-ks font-16 lineh-16 weight-500 color-29 flex-direction-column"

                              // style={{
                              //   marginRight: "10px",
                              //   marginLeft: "-30px",
                              // }}
                            >
                              <div
                                className="posttagfirst"
                              >
                                {blogPost.tag1}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              </div>
                              <div
                              className="postTagHide"
                              >
                                {" "}
                                {blogPost.tag2}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              </div>
                              <div
                                className="postTagHide"
                              >
                                {" "}
                                {blogPost.tag3}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              </div>
                              <div
                               className="postTagHide"
                              >
                                {" "}
                                {blogPost.tag4}&nbsp;&nbsp;&nbsp;&nbsp;{" "}
                              </div>
                              <div
                                style={{
                                  marginBottom: "10px",
                                  marginLeft: "10px",
                                }}
                              >
                                {" "}
                                {blogPost.tag5}&nbsp;&nbsp; &nbsp;&nbsp;
                              </div>
                              {/* <div style={{marginBottom:"10px"}}> {blogPost.tag6}&nbsp;&nbsp; <span>|</span>&nbsp;&nbsp;</div>
                              <div style={{marginBottom:"10px"}}>{blogPost.tag7}&nbsp;&nbsp; <span>|</span>&nbsp;&nbsp;</div> */}
                            </div>

                            {/* <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                 
                              </span>
                          
                         
                              <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                  {blogPost.tag3}
                              </span>
                            
                              <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                 {blogPost.tag4}
                              </span>
                            
                              <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                 {blogPost.tag5}
                              </span>
                            
                              <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                   {blogPost.tag6}
                              </span>
                         
                           
                              <span
                                className="font-ks font-16 lineh-16 weight-500 color-29"
                                style={{marginRight:"10px"}}
                              >
                                  {blogPost.tag7}
                              </span>
                        
                          */}
                          </div>
                        </div>
                        {/* <div className="share-area">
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
                        </div> */}
                      </div>
                      {/* <div className="boredr30 borderpadding1" /> */}

                      <div id="blog_details" style={{ marginBottom: "35px" }}>
                        <h1 className="font-24 weight-600 color-29 font-lora " style={{ marginBottom: "25px" }}>
                          Blog Comments (
                            {count}
                            )
                        </h1>
                        
                        {/* <div className="reply-section-area margin-b30 margin-t32">
                          <div className="replyfleex-area">
                            <div className="repl-boxarea">
                              <div className="replyimg">
                                <img
                                  src="/assets/images/sectionimg/replyimg1.png"
                                  alt=""
                                />
                              </div>
                              <div className="reply-text">
                                <a className="color-29">
                                  <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                    Matthew Larson
                                  </h1>
                                </a>
                                <a className="color-30">
                                  <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                    03 March 2024
                                  </p>
                                </a>
                              </div>
                            </div>
                            <a className="color-30">
                              <span className="font-ks font-16 weight-600 color-29 lineh-20">
                                <i className="fa-solid fa-reply" />
                                Reply
                              </span>
                            </a>
                          </div>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            This article effectively highlights how AI is
                            revolutionizing revenue cycle management in
                            healthcare, from improved coding accuracy to
                            personalized patient experiences. The integration of
                            machine learning and automation is reshaping the
                            industry, offering a more efficient and
                            patient-centric approach to financial management.{" "}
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
                                <a className="color-29">
                                  <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                    Sergio Daugherty
                                  </h1>
                                </a>
                                <a className="color-30">
                                  <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                    09 March 2023
                                  </p>
                                </a>
                              </div>
                            </div>
                            <div className="color-30">
                              <span className="font-ks font-16 weight-600 color-29 lineh-20">
                                <i className="fa-solid fa-reply" />
                                Reply
                              </span>
                            </div>
                          </div>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                            This article adeptly showcases AI's transformative
                            impact on healthcare's revenue cycle management,
                            from enhancing coding precision to personalizing
                            patient interactions. The integration of machine
                            learning and automation is fundamentally changing
                            the sector, providing a more streamlined and
                            patient-focused financial management approach.{" "}
                          </p>
                        </div> */}
<div>
      {coments?.slice(0,2).map((item, index) => {
  return (
    <div className="reply-section-area" key={index}>
      <div className="replyfleex-area">
        <div className="repl-boxarea" >
          <div className="replyimg" style={{fontWeight:'600px',width:'50px',height:'50px',display:'flex',alignItems:'center',borderRadius:'50%',background:'linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)'}}>
            <b style={{textAlign:'center',width:'100%',color:'white'}}>
            {item.lastName.charAt(0).toUpperCase()} {item.firstName.charAt(0).toUpperCase()}
            </b>
         
            {/* <img
              src="/assets/images/sectionimg/replyiimg2.png"
              alt="Profile Image"
            /> */}
          </div>
          <div className="reply-text">
            <a className="color-29">
              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                {item.lastName} {item.firstName}
              </h1>
            </a>
            <a className="color-30">
              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                {moment(item.createdDate).format('MM-DD-YYYY')}
              </p>
            </a>
          </div>
        </div>
        <div className="color-30">
          {/* <span className="font-ks font-16 weight-600 color-29 lineh-20">
            <i className="fa-solid fa-reply" />
            Reply
          </span> */}
        </div>
      </div>
      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
        {item.message}
      </p>
    </div>
  );
        })}
        {click && coments?.slice(2).map((item, index) => {
  return (
    <div className="reply-section-area" key={index}>
      <div className="replyfleex-area">
        <div className="repl-boxarea" >
          <div className="replyimg" style={{fontWeight:'600px',width:'50px',height:'50px',display:'flex',alignItems:'center',borderRadius:'50%',background:'linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)'}}>
            <b style={{textAlign:'center',width:'100%',color:'white'}}>
            {item.lastName.charAt(0).toUpperCase()} {item.firstName.charAt(0).toUpperCase()}
            </b>
         
            {/* <img
              src="/assets/images/sectionimg/replyiimg2.png"
              alt="Profile Image"
            /> */}
          </div>
          <div className="reply-text">
            <a className="color-29">
              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                {item.lastName} {item.firstName}
              </h1>
            </a>
            <a className="color-30">
              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                {moment(item.createdDate).format('MM-DD-YYYY')}
              </p>
            </a>
          </div>
        </div>
        <div className="color-30">
          {/* <span className="font-ks font-16 weight-600 color-29 lineh-20">
            <i className="fa-solid fa-reply" />
            Reply
          </span> */}
        </div>
      </div>
      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
        {item.message}
      </p>
    </div>
  );
        })}
        <div className="w-[100%] " style={{display:'flex',justifyContent:'end'}}>
          {count <=2 ? " ":
          //  <Button onClick={()=>{setClick(!click)}} className="w-[20px]" >{click?"Less":"More"}</Button>
          <div className="contact-3 d-lg-block d-none" style={{marginRight:"34px"}}>
                    <div className="all-3-btn theme-btn1">


                    <div
                  className="theme-btn4  d-inline-block margn-left"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <div  
                  style={{display:"flex", alignItems:"center"}}
                  
                  onClick={()=>{setClick(!click)}} >
                  <a
               
                    className="theme-btn5 font-outfit   weight-700  " style={{fontSize:'14px',padding:'7px 20px'}}
                  >
                   {click?"Less":"More"}
                   
                  </a>
                  </div>
                
                </div>
                    </div>
                  </div>
           }
       

</div>
</div>





                        
                      </div>









                      <div className="blogontact-section-area">
                        <h1 className="font-24 weight-600 color-29 font-lora margin-b">
                          Leave a Reply
                        </h1>
                        <p className="font-ks font-16 lineh-26 weight-500 color-30">
                          Provide clear contact information, including phone
                          number, email, and address.
                        </p>
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="bloginput">
                              <input
                                type="text"
                                placeholder="First Name"
                                value={inputValue.firstName}
                                id="firstName"
                                name="firstName"
                                onChange={handleChange}
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.firstName}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="bloginput">
                              <input
                                type="text"
                                placeholder="Last Name"
                                className="font-ks"
                                id="lastName"
                                name="lastName"
                                value={inputValue.lastName}
                                onChange={handleChange}
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.lastName}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="bloginput">
                              <input
                                type="email"
                                placeholder="Email"
                                className="font-ks"
                                id="email"
                                name="email"
                                value={inputValue.email}
                                onChange={handleChange}
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.email}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="bloginput">
                              <input
                                type="number"
                                placeholder="Phone"
                                className="font-ks"
                                id="phone"
                                name="phone"
                                value={inputValue.phone}
                                onChange={handleChange}
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.phone}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="bloginput">
                              <input
                                type="text"
                                placeholder="Subject"
                                className="font-ks"
                                id="subjectBody"
                                name="subjectBody"
                                value={inputValue.subjectBody}
                                onChange={handleChange}
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.subjectBody}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="bloginput">
                              <textarea
                                value={inputValue.message}
                                cols={30}
                                rows={10}
                                id="message"
                                name="message"
                                placeholder="Message"
                                onChange={handleChange}
                                className="font-ks"
                              />
                              <span style={{ color: "red" }} className="error">
                                {errors.message}
                              </span>
                            </div>
                          </div>
                          {/* <div className="theme-btn4  d-inline-block margin-left service-center">
                <a
                  
                  className="theme-btn5 font-outfit font-16  weight-700 margin-t32"onClick={() => formSubmit()}
                >
                   Submit{" "}
                  <span>
                    <i className="fa-solid fa-arrow-right-long" />
                  </span>
                </a>
              </div> */}
                          <div className="col-lg-12">
                            <div
                              className="theme-btn4 margin-t32 margn-left"
                              data-aos="fade-left"
                              data-aos-duration={1200}
                            >
                              <button
                                onClick={() => formSubmit()}
                                className="schedule_btn theme-btn5 font-outfit font-16  weight-700 "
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
                </div>
              </div>
            </div>
            {/*===== BLOGLEFT  END=======*/}
            {/*===== BLOGLEFT BLOG STARTS=======*/}
            {/* <div className="blogleft-blog-section-area section-padding8">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-6 m-auto">
                                        <div className="blog-left-header text-center margin-b60">
                                            <h1 className="font-lora font-40 lineh-50 weight-600 color-29">Read Our More Blog</h1>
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
                                                        <p className="font-Ks font-16 weight-500 color-ni lineh-26">02 Nov 2023</p>
                                                    </Link>
                                                </div>
                                                <Link href="/blogmiddle" className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover">Investment
                                                    strategies: Building wealth with confidence</Link>
                                                <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">We take pride in the
                                                    success stories of our clients and the trust they place in consult.</p>
                                                <Link href="/blogmiddle" className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2">Learn
                                                    More <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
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
                                                        <p className="font-Ks font-16 weight-500 color-ni lineh-26">02 Nov 2023</p>
                                                    </Link>
                                                </div>
                                                <Link href="/blogmiddle" className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover">Retirement
                                                    planning: Securing your golden years</Link>
                                                <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">We take pride in the
                                                    success stories of our clients and the trust they place in consult.</p>
                                                <Link href="/blogmiddle" className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2">Learn
                                                    More <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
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
                                                        <p className="font-Ks font-16 weight-500 color-ni lineh-26">02 Nov 2023</p>
                                                    </Link>
                                                </div>
                                                <Link href="/blogmiddle" className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover">Building
                                                    an emergency fund: Financial safety net consult</Link>
                                                <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">We take pride in the
                                                    success stories of our clients and the trust they place in consult.</p>
                                                <Link href="/blogmiddle" className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2">Learn
                                                    More <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
            <Cta3 />
            {/*===== BLOGLEFT BLOG END=======*/}
            {/*===== CTA STARST=======*/}
            {/* <div className="cta5-section-area section-padding4">
                            <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-lg-6">
                                        <div className="cta5-auhtor6-area">
                                            <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Get expert Law
                                                advice on criminal strategies</h1>
                                            <p className="font-ks font-16 lineh-26 weight-500 color-21">We believe that informed clients make
                                                better Law decisions. As part of our service, we'll provide educational resources and
                                                workshops to help.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-2" />
                                    <div className="col-lg-4">
                                        <div className="cta5-btn5-sexction">
                                            <Link href="/contact1" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Get Law Advice
                                                <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                            <Link href="/contact2" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us 
                                                <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                        </div> */}
                          <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
          </>
       
        </Layout>
      </>
       
      )}
      <Toaster
        open={toasterOpen}
        setOpen={setToasterOpen}
        message={toasterMessage}
        condition={toasterCondition}
      />
    </>
  );
}
