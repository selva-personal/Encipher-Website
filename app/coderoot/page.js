"use client";
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Certificate from "@/components/sections/Certificate";
import Cta3 from "@/components/sections/Cta3";

import Link from "next/link";
import { sendMessagePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";

import Head from "next/head";
import Script from "next/script";
import GameServer from "../game-solution/page";
import GameServices from "../game-services/page";
import GameFeatures from "../game-features/page";
import CyberAbout from "../cuberdesign/page";
import ProductContent from "../product-describtion/page";
import Blog7 from "../product-blogs/page";
import HeroSectionFourth from "../coderoot-describtion/page";
import FeatureImgTwo from "../coderoot-whychoose/page";
import ContactFormDesign from "../contactFormDesign/page";
import CtaSubscribe from "../pop-up-contact/page";
import TestimonialTwo from "../two-testimonials/page";
import DigiSerives from "../coderoot-cardchoose/page";
// import TestimonialTwo from "../two-testimonials/page";
// import { metadata } from "./metadata";

export const metadata2 = {
  title: "CODE ROOT TITLE ",
  description: "CODE ROOT DESC.",
};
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
    "Subscribed Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("submit");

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
      setBtnTitle("Loading...");
      const result = await sendMessagePost(inputValue);
      if (result?.status == 200) {
        setInputValue({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          message: "",
        });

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
    setBtnTitle("Submit");
    setErrors(newErrors);
  };

  useEffect(() => {
    document.title = metadata2.title;
  }, []);

  return (
    <>
      <Head>
        <link rel="canonical" href="https://encipherhealth.com/cogentai" />
        <title>{metadata2.title}</title>
        <meta name="description" content={`${metadata2.description}`} />
        <meta
          property="og:title"
          content="Efficient Healthcare Coding Enabled by Real-Time Documentation"
        />
        <meta
          property="og:description"
          content="Cogent AI conducts real-time clinical documentation assessment, ensuring accuracy in coding, compliance, and efficiency in healthcare workflows."
        />
        <meta property="og:url" content="https://encipherhealth.com/cogentai" />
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
        breadcrumbTitle="CodeRoot"
        img="/"
      >
        <div>
          <HeroSectionFourth />
          {/* <GameFeatures /> */}
          <DigiSerives />
          <CtaSubscribe codeRootBacground defaultValueCodeRoot />
          <FeatureImgTwo />
          <Blog7 />
          {/* <TestimonialTwo /> */}
          <div id="scroll-div">
            <ContactFormDesign />
          </div>

          <Cta3 />

          <div
            className="events_main_container  case-study-scetion-area "
            style={{
              display: "flex",
              justifyContent: "center",
              backgroundImage: "none",
            }}
          ></div>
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
