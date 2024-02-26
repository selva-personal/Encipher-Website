
"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Service13 from "@/components/sections/Service13";
import Link from "next/link";
import { sendMessagePost } from "../../app/ApiService/apiservice";
import  Toaster  from "../../components/toaster/page";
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


  
  return (
    <>
      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Products"
      >
        <div>
          <Service13/>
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

          <div className="contact2-section-area section-padding5">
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
