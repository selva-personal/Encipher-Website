"use client";
import { useEffect, useState } from "react";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import Head from "next/head";
import Script from "next/script";
import dynamic from "next/dynamic";
import ContactFormDesign from "../contactFormDesign/page";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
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
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Send message Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("Submit");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
    setErrors({
      ...errors,
      [name]: value ? "" : `*${name.replace("_", " ")} is required`,
    });
  };

  const formSubmit = async () => {
    let formValid = true;
    const newErrors = { ...errors };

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

  useEffect(() => {}, []);

  return (
    <>
      <Head>
        <title>Contact Us | Encipher Health</title>
        <meta
          name="description"
          content="Eager to discover more about our company, healthcare technology, or risk adjustment coding & auditing solutions? Reach out to us now."
        />
        <link rel="canonical" href="https://encipherhealth.com/contact" />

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

      <Layout
        headerStyle={2}
        footerStyle={2}
        breadcrumbTitle="Get in touch with us! "
      >
        <div>
          <ContactFormDesign />
          {/* <div
            className="contcatinner2-scetio-area "
            style={{ padding: "90px 0px 90px" }}
          >
            <div className="container">
              <div className="row ">
                <div className="col-lg-12">
                  <div className="contact2-all-contact contact2inner">
                    <div className="row align-items-center">
                      <div className="col-lg-6">
                        <div className="contact2-maincontact">
                          <h2 className="font-24 font-lora lineh-24 color-29 weight-600 margin-b">
                            Send Us A Message
                          </h2>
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
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.first_name}
                                  </span>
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
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.last_name}
                                  </span>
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
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.phone_number}
                                  </span>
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
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.email}
                                  </span>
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
                                  <span
                                    style={{ color: "red" }}
                                    className="error"
                                  >
                                    {errors.message}
                                  </span>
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
                                alt="noImage"
                              />
                            </div>

                            <div className="contact-location">
                              <h3 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                                Contact us
                              </h3>
                              <p>USA Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 margin-b20 ">
                                1007 N Orange St. 4th Floor Ste. 1382
                                Wilmington,
                                <br /> New Castle, DE- 19801
                              </p>
                              <p>India Address</p>
                              <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                                No 11, Ground Floor, Tek Tower, OMR,
                                Thoraipakkam,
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
                              <h3 className="font-20 font-lora lineh-24 color weight-600 margin-b">
                                Call or text
                              </h3>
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
                              <h3 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                                Email us today
                              </h3>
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
          </div> */}
        </div>
      </Layout>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
          title="Google Tag Manager"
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

{
  /* <meta property="og:title" content="Contact Us | Encipher Health" />
<meta
  property="og:description"
  content="Eager to discover more about our company, healthcare technology, or risk adjustment coding & auditing solutions? Reach out to us now."
/>
<meta property="og:url" content="https://encipherhealth.com/contact" /> */
}
