import Head from "next/head";
import Link from "next/link";
import Script from "next/script";
import dynamic from "next/dynamic";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  const ourmissionimage = "/assets/images/about-us/our-mission-image.png";
  const elementor17 = "/assets/images/elementor/elementor17.png";
  const check1 = "/assets/images/icons/check1.png";

  return (
    <>
      <Head>
        <title>
          About Us | Encipher Health - AI Transforming Healthcare Reimbursements
        </title>
        <meta
          name="description"
          content="We are revolutionizing the healthcare risk adjustment arena for payers, providers, and medical coders through our AI-powered solutions."
        />
        <link rel="canonical" href="https://encipherhealth.com/about-us" />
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

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="About Us">
        <div>
          <div className="mission-area-starts section-padding5 margin-b30">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="missionimg">
                    <img
                      loading="lazy"
                      src={ourmissionimage}
                      alt="noImage"
                      className="missionimg2"
                    />
                    <img
                      loading="lazy"
                      src={elementor17}
                      alt="noImage"
                      className="elementor-9 keyframe3"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="missiontextarea">
                    <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">
                      Our Vision
                    </h1>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">
                      Connected Health Ecosystem to provide accurate and real
                      time information which helps identify risk on a timely
                      manner and deliver better care.
                    </p>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">
                      The Encipher Suite of healthcare information services and
                      solutions is administered and overseen by a team of
                      strategic advisors who possess significant experience and
                      expertise in the field. Our esteemed advisors collaborate
                      closely with clients to assist them in addressing the
                      obstacles they face and maximizing the advantages
                      available within the healthcare business spectrum.
                    </p>
                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b">
                      We aim to provide:
                    </p>

                    <ul style={{ paddingLeft: "2rem" }}>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                        <span>
                          <img loading="lazy" src={check1} alt="noImage" />
                        </span>{" "}
                        Precise
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                        <span>
                          <img
                            loading="lazy"
                            src="/assets/images/icons/check1.png"
                            alt="noImage"
                          />
                        </span>{" "}
                        Real-time information
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                        <span>
                          <img
                            loading="lazy"
                            src="/assets/images/icons/check1.png"
                            alt="noImage"
                          />
                        </span>{" "}
                        Identify risks promptly
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17">
                        <div style={{ display: "flex" }}>
                          <div>
                            <span>
                              <img
                                loading="lazy"
                                src="/assets/images/icons/check1.png"
                                alt="noImage"
                              />
                            </span>
                          </div>

                          <div>
                            {" "}
                            Revolutionize care delivery for optimal health
                            outcomes
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="service-3-section-area "
            style={{
              paddingBottom: "70px",
              paddingTop: "70px",
              backgroundColor: "rgb(12, 16, 76)",
            }}
          >
            <div className="container">
              {/* <div className="row">
              <div
                className="col-lg-12"
                data-aos="fade-up"
                data-aos-duration={800}
              >
                <div className="service-4-textarea4 text-center margin-b60">
                  <h1 className="font-lora font-48 lineh-56 weight-600 " style={{color:"white"}}>
                    Our Expertise
                  </h1>
                </div>
              </div>
            </div> */}
              <div
                className="row"
                style={{
                  alignContent: "center",
                  // justifyContent: "space-between",
                }}
              >
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={800}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <div className="service-4-textarea4 text-center ">
                    <h1
                      className="font-lora font-31 lineh-56 weight-600 "
                      style={{ color: "white", marginBottom: "30px" }}
                    >
                      Our Expertise
                    </h1>
                  </div>
                </div>
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={800}
                >
                  <div className="service4-boxarea5 text-center ">
                    <div className="service5-boxarea5">
                      <div className=" margin-b20">
                        <img
                          width={60}
                          height={60}
                          src="/assets/images/services/ai.png"
                          alt="noImage"
                          // style={{ marginBottom: "4px" }}
                        />
                      </div>
                      <div>
                        <p className="font-lora font-20 lineh-26 weight-600 color-31">
                          AI
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                >
                  <div className="service4-boxarea5 text-center ">
                    <div className="service5-boxarea5">
                      <div className=" margin-b20">
                        <img
                          width={60}
                          height={60}
                          src="/assets/images/services/ocr.png"
                          alt="noImage"
                          // style={{ marginLeft: "8px", marginBottom: "13px" }}
                        />
                      </div>
                      <div>
                        <p className="font-lora font-20 lineh-26 weight-600 color-31">
                          OCR
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={1200}
                >
                  <div className="service4-boxarea5 text-center ">
                    <div className="service5-boxarea5">
                      <div className=" margin-b20">
                        <img
                          width={55}
                          height={55}
                          src="/assets/images/services/nlp.png"
                          alt="noImage"
                          // style={{ marginBottom: "8px", marginLeft: "8px" }}
                        />
                      </div>
                      <div>
                        <p className="font-lora font-20 lineh-26 weight-600 color-31">
                          NLP
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={1400}
                >
                  <div className="service4-boxarea5 text-center ">
                    <div className="service5-boxarea5">
                      <div className=" margin-b20">
                        <img
                          width={60}
                          height={60}
                          // style={{ marginLeft: "8px", marginBottom: "8px" }}
                          src="/assets/images/services/mldl.png"
                          alt="noImage"
                        />
                      </div>
                      <div>
                        <p className="font-lora font-20 lineh-26 weight-600 color-31">
                          ML/DL
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-2 col-md-6"
                  data-aos="fade-up"
                  data-aos-duration={1000}
                >
                  <div className="service4-boxarea5 text-center">
                    <div className="service5-boxarea5">
                      <div className=" margin-b20">
                        <img
                          width={60}
                          height={60}
                          src="/assets/images/services/kg.png"
                          alt="noImage"
                        />
                      </div>
                      <div>
                        <p className="font-lora font-20 lineh-26 weight-600 color-31">
                          KG
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="about2-section-area "
            style={{
              backgroundColor: "rgb(245, 246, 254)",
              paddingTop: "5px  ",
            }}
          >
            <div className="container">
              <div className="column align-items-center">
                <div
                  className="col-lg-12"
                  data-aos="fade-center"
                  data-aos-duration={800}
                >
                  <div
                    className="about-2-textarea"
                    style={{
                      textAlign: "center",

                      marginTop: "30px",
                    }}
                  >
                    <h1
                      className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                      style={{}}
                    >
                      Our Dedication to Protecting Patient Data
                    </h1>

                    <p className="font-outfit font-16 lineh-26 color-17 weight-500">
                      At Encipher Health, we are dedicated to ensuring the
                      privacy and security of your patients' data. We recognize
                      the substantial responsibility borne by healthcare
                      providers, payors, medical coding, and health tech
                      companies in managing extensive sensitive information. It
                      is our responsibility to furnish secure technology
                      solutions and services that exceed industry standards,
                      safeguarding this invaluable data.
                    </p>
                    <div className="row">
                      <div
                        className="col-lg-12 text-center"
                        data-aos="fade-up"
                        data-aos-duration={1200}
                        style={{}}
                      >
                        <div
                          className="theme-btn4  d-inline-block margin-left service-center"
                          style={{ marginBottom: "61px" }}
                        >
                          <Link
                            href="/contact"
                            className="theme-btn5 font-outfit font-16  weight-700 margin-t32"
                          >
                            Learn More{" "}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="client2-scetion-area service2-section-areas-first "
            style={{
              paddingBottom: "10px",

              backgroundColor: "rgb(245, 246, 254)",
            }}
          >
            <div className="container">
              <div className="row  " style={{ marginBottom: "25px" }}>
                <div
                  className="col-lg-6"
                  // data-aos="fade-left"
                  // data-aos-duration={1000}
                  style={{ padding: "20px" }}
                >
                  <div
                    className="client2-textarea"
                    style={{
                      boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                      borderRadius: "20px",
                      padding: "38px 0px 20px 19px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginBottom: "20px",
                      }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/about-us/Untitleddesign.png"
                        alt="noImage"
                        // width={250}
                        // height={200}
                      />
                    </div>
                    <h2 className="font-lora  weight-600 color-ni  hippafont margin-b28 ">
                      Next-Generation Security Solutions for Superior Data
                      Protection{" "}
                    </h2>

                    <h3 className="font-outfit font-20 lineh-26 color-26 weight-500 margin-b">
                      HIPAA Compliant
                    </h3>

                    <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                      As electronic health records (EHRs) and digital health
                      systems are increasingly integrated, there's an imperative
                      for robust security measures to safeguard patient data
                      against unauthorized access, breaches, or cyberattacks.
                      The Health Insurance Portability and Accountability Act
                      <a href="/cogentai" style={{ color: "rgb(39, 54, 255)" }}>
                        (HIPAA)
                      </a>{" "}
                      furnishes guidelines for establishing safeguards and
                      controls to ensure the confidentiality, integrity, and
                      availability of electronic PHI.
                    </p>
                    {/* <div style={{ width: "100%" }}>
                      <div
                        className="service-vectorare-about1 servicevector ts  "
                        style={{ backgroundColor: "rgb(245, 246, 254)" }}
                      >
                        <img
                          src="/assets/images/about-us/Untitleddesign.png"
                          alt="noImage"
                          // className="ts"
                        />
                      </div>
                    </div> */}
                  </div>
                </div>
                <div
                  className="col-lg-6"
                  // data-aos="fade-left"
                  // data-aos-duration={1000}
                  style={{ padding: "20px" }}
                >
                  <div
                    className="client2-textarea"
                    style={{
                      boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                      borderRadius: "20px",
                      padding: "38px 0px 20px 19px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginBottom: "20px",
                      }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/about-us/azure.png"
                        alt="noImage"
                        // width={250}
                        // height={200}
                      />
                    </div>
                    <h2 className="font-lora  weight-600 color-ni  hippafont margin-b28 ">
                      Our Partners in Patient Data Protection Platform
                    </h2>

                    <h3 className="font-outfit font-20 lineh-26 color-26 weight-500 margin-b">
                      Microsoft Azure
                    </h3>

                    <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                      Microsoft Azure's robust compliance certifications,
                      including HIPAA, underscore its dedication to adhering to
                      industry standards and regulatory frameworks governing
                      patient data management. Azure further aids healthcare
                      organizations in navigating complex compliance
                      requirements by offering advanced compliance tools,
                      resources, expert guidance, and continuous updates for
                      seamless operations and enhanced data security.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="row d-flex justify-content-center align-item-center "
                style={{ marginBottom: "25px" }}
              >
                <div
                  className="col-lg-6 "
                  // data-aos="fade-left"
                  // data-aos-duration={1000}
                  style={{ padding: "20px" }}
                >
                  <div
                    className="client2-textarea"
                    style={{
                      boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
                      borderRadius: "20px",
                      padding: "0px 0px 20px 19px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <img
                        loading="lazy"
                        src="/assets/images/about-us/nividia.png"
                        alt="noImage"
                        // width={250}
                        // height={200}
                      />
                    </div>
                    <h2 className="font-lora  weight-600 color-ni  hippafont margin-b28 ">
                      Transforming Healthcare Data Processing with NVIDIA
                      Technologies{" "}
                    </h2>

                    <h3 className="font-outfit font-20 lineh-26 color-26 weight-500 margin-b">
                      NVIDIA Technologies
                    </h3>

                    <p className="font-outfit font-16 lineh-26 color-26 weight-500 margin-b">
                      Encipher Health harnesses the power of NVIDIA’s advanced
                      GPU and AI technologies, transforming healthcare delivery.
                      By leveraging these cutting-edge solutions, we enhance
                      data processing speed and accuracy, enabling better
                      patient outcomes. Our collaboration with NVIDIA ensures
                      that we remain at the forefront of healthcare innovation
                      and efficiency.
                    </p>
                  </div>{" "}
                </div>
              </div>
            </div>
          </div>
          <div
            className="about2-section-area "
            style={{
              background: "#002147",
            }}
          >
            <div className="container">
              <div className="column align-items-center">
                <div className="col-lg-12">
                  <div
                    className="about-2-textarea"
                    style={{
                      textAlign: "center",
                    }}
                  >
                    <h1
                      className="font-outfit font-30 weight-400  color-17 margin-b20 speaktoanexpert"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                      style={{
                        paddingBottom: "25px",
                        paddingTop: "25px",
                        color: "white",
                      }}
                    >
                      <p style={{ marginTop: "10px", marginBottom: "10px" }}>
                        {" "}
                        Interested in ENCIPHER HEALTH'S Secure Solutions &
                        Services?{" "}
                      </p>

                      <a
                        href="https://calendly.com/encipher-demo/ai-transforming-healthcare-reimbursements"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          marginLeft: "15px",
                          padding: "19px",
                          background:
                            "linear-gradient(90deg, rgba(28, 8, 139, 254) 0%, rgba(0, 94, 224, 238) 100%)",
                          borderRadius: "10px",
                          fontSize: "16px",
                          color: "white",

                          cursor: "pointer", // Add cursor pointer for better UX
                        }}
                      >
                        SPEAK TO AN EXPERT
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="team1-section-area section-padding8">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="team-section-textarea text-center margin-b60">
                    <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20 clienth2">
                      Meet Our Core Team
                    </h1>
                  </div>
                </div>
              </div>
              <div className="row">
                <div
                  className="col-lg-4 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1000}
                  data-aos-easing="linear"
                >
                  <div className="team11-parent-boxarea team12-boxarea">
                    <div
                      className="team11-boxarea"
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        className="team11imges"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          loading="lazy"
                          src="/assets/images/about-us/Prem-kumar.jpg"
                          alt="noImage"
                        />
                      </div>
                      <div
                        className="team11-social-links"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <ul>
                          <li>
                            <Link
                              href="https://www.linkedin.com/in/prem-kumar-p-b8488727/	"
                              target="blanlk"
                            >
                              <i className="fa-brands fa-linkedin" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div
                      className="team11-textarea"
                      style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
                    >
                      <div className="teamsname">
                        <p className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12">
                          {" "}
                          Prem Kumar{" "}
                        </p>
                        <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                          Chairman/Co-Founder
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-4 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1200}
                  data-aos-easing="linear"
                >
                  <div className="team11-parent-boxarea team12-boxarea">
                    <div className="team11-boxarea" style={{ height: "473px" }}>
                      <div
                        className="team11imges"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          loading="lazy"
                          src="/assets/images/about-us/Sanjeeth-Jayabalan.png"
                          alt="noImage"
                          style={{ width: "88.7%", height: "476px" }}
                        />
                      </div>
                      <div
                        className="team11-social-links"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <ul>
                          <li>
                            <Link
                              href="https://www.linkedin.com/in/sanjeeth-jayapalan-50871b122/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app	"
                              target="blanlk"
                            >
                              <i className="fa-brands fa-linkedin" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div
                      className="team11-textarea "
                      style={{
                        position: "absolute",
                        width: "381px",
                        left: "4%",
                        boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                      }}
                    >
                      <div className="teamsname">
                        <p className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12">
                          Sanjeeth Jayabalan
                        </p>
                        <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                          CEO/Co-Founder
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-4 col-md-6"
                  data-aos="zoom-in"
                  data-aos-duration={1400}
                  data-aos-easing="linear"
                >
                  <div className="team11-parent-boxarea team12-boxarea">
                    <div className="team11-boxarea">
                      <div
                        className="team11imges"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          loading="lazy"
                          src="/assets/images/about-us/Mike-Lazar.png"
                          alt="noImage"
                        />
                      </div>
                      <div className="team11-social-links">
                        <ul>
                          <li>
                            <Link
                              href="https://www.linkedin.com/in/mike-lazar-191165270/"
                              target="blanlk"
                            >
                              <i className="fa-brands fa-linkedin" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div
                      className="team11-textarea "
                      style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
                    >
                      <div className="teamsname">
                        <p className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12">
                          Mike Lazar
                        </p>
                        <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                          CFO/Co-Founder
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
    </>
  );
}

{
  /* <meta
property="og:title"
content="About Us | Encipher Health - AI Transforming Healthcare Reimbursements"
/>
<meta
property="og:description"
content="We are revolutionizing the healthcare risk adjustment arena for payers, providers, and medical coders through our AI-powered solutions."
/>
<meta
property="og:url"
content="https://encipherhealth.com/about-us"
/> */
}
