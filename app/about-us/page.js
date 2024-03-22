import CounterUp from "@/components/elements/CounterUp";
// import Layout from "@/components/layout/Layout";
import Team3 from "@/components/sections/Team3";
import Head from "next/head";
import Link from "next/link";
import Script from "next/script";
import dynamic from "next/dynamic";

const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});
export default function Home() {
  return (
    <>
      <Head>
        <title>hii</title>
        <meta name="description" content="hii" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-D3BLE12QN0" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-D3BLE12QN0');
        `}
          <title>About Us | Encipher Health</title>
          <link rel="canonical" href="https://encipherhealth.com/about-us"></link>
          <meta
            property="og:title"
            content="About Us | Encipher Health 
"
          ></meta>
          <meta
            property="og:description"
            content="We are revolutionizing the healthcare risk adjustment arena for payers, providers, and medical coders through our AI-powered solutions."
          />
          <meta
            property="og:url"
            content="https://encipherhealth.com/about-us"
          ></meta>
        </Script>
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
      <title>About Us | Encipher Health</title>
      <link rel="canonical" href="https://encipherhealth.com/about-us"></link>
      <meta
        property="og:title"
        content="About Us | Encipher Health 
"
      ></meta>
      <meta
        property="og:description"
        content="We are revolutionizing the healthcare risk adjustment arena for payers, providers, and medical coders through our AI-powered solutions."
      />
      <meta property="og:url" content="https://encipherhealth.com/about-us"></meta>

      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="About Us">
        <div>
          {/*===== ABOUT STARTS=======*/}
          {/* <div className="about3-section-area section-padding5">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="about3-images1">
                                        <img src="/assets/images/sectionimg/about3-img1.png" alt="" />
                                        <img src="/assets/images/elementor/elementor17.png" alt="" className="elementor-9 keyframe3" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="about3-textarea1">
                                        <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">About Us</span>
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">Mission Values Of Your Law Consult Firm</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Provide professional advice and guidance on legal matters, helping clients understand their rights, obligations, and potential courses.</p>
                                        <div className="counter3-area3">
                                            <div className="row">
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center margin-b20 margin-t32">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={959} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Case Settlement</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center margin-b20 margin-t32">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={250} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Insurance Settlment</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={388} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Personal Injury</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="counter3-boxarea4 text-center">
                                                        <div className="counter4-boxarea4">
                                                            <h1 className="font-lora font-40 lineh-40 color-29 margin-b weight-600">
                                                                <CounterUp count={400} />+
                                                            </h1>
                                                            <p className="font-ks font-16 lineh-16 weight-500 color-30">Divorce Case</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <Link href="/about" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32">
                                            About Us{" "}
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
          {/*===== ABOUT END=======*/}
          {/*===== LAW PROVIDE STARTS =======*/}
          {/* <div className="lawprovide-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="lawprovide-textarea">
                                        <h1 className="font-lora font-48 lineh-56 weight-600 color-29 margin-b20">Our Team Provide Customer Centric Advice to Corporations</h1>
                                        <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">Business Law Consulting: Detailed information about your business law services, including entity formation, contracts, mergers, acquisitions, and more. ntellectual Property.</p>
                                        <p className="font-ks font-16 weight-500 lineh-26 color-30">Our team of seasoned legal professionals brings a wealth of experience across various practice areas. You can trust us to provide accurate, up-to-date, and effective legal advice.</p>
                                        <Link href="/team" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32">
                                            Meet Our Attorneys
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="lawprovide-boaxrea margin-b30">
                                        <div className="guidiance-boxarea">
                                            <img src="/assets/images/icons/gudeiance1.svg" alt="" className="ts" />
                                        </div>
                                        <div className="lax-conultingprovide">
                                            <Link href="/servicemiddle" className="color-29">
                                                <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b14 ts">Personal Legal Guidance</h1>
                                            </Link>
                                            <p className="font-ks lineh-26 weight-500 color-30 font-16 ts">The first and most crucial step is understanding your unique financial aspirations and challenges.</p>
                                        </div>
                                    </div>
                                    <div className="lawprovide-boaxrea margin-b30">
                                        <div className="guidiance-boxarea">
                                            <img src="/assets/images/icons/consulting1.svg" alt="" className="ts" />
                                        </div>
                                        <div className="lax-conultingprovide">
                                            <Link href="/servicemiddle" className="color-29">
                                                <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b14 ts">Business Strategy Consulting</h1>
                                            </Link>
                                            <p className="font-ks lineh-26 weight-500 color-30 font-16 ts">The first and most crucial step is understanding your unique financial aspirations and challenges.</p>
                                        </div>
                                    </div>
                                    <div className="lawprovide-boaxrea">
                                        <div className="guidiance-boxarea">
                                            <img src="/assets/images/icons/support1.svg" alt="" className="ts" />
                                        </div>
                                        <div className="lax-conultingprovide">
                                            <Link href="/servicemiddle" className="color-29">
                                                <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b14 ts">Litigation Support</h1>
                                            </Link>
                                            <p className="font-ks lineh-26 weight-500 color-30 font-16 ts">The first and most crucial step is understanding your unique financial aspirations and challenges.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor25" />
                    </div> */}
          {/*===== LAW PROVIDE END=======*/}
          {/*===== MISSION STARTS=======*/}
          <div className="mission-area-starts section-padding5 margin-b30">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="missionimg">
                    <img
                      src="/assets/images/icons1/visionpage1.png"
                      alt=""
                      className="missionimg2"
                    />
                    <img
                      src="/assets/images/elementor/elementor17.png"
                      alt=""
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
                          <img src="/assets/images/icons/check1.png" alt="" />
                        </span>
                        Precise
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                        <span>
                          <img src="/assets/images/icons/check1.png" alt="" />
                        </span>
                        Real-time information
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17 margin-b20">
                        <span>
                          <img src="/assets/images/icons/check1.png" alt="" />
                        </span>
                        Identify risks promptly
                      </li>
                      <li className="font-ks font-16 lineh-16 weight-600 color-17">
                        <div style={{ display: "flex" }}>
                          <div>
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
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
                    {/* <Link
                      href="/servicev1"
                      className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32"
                    >
                      Learn More{" "}
                      <span>
                        <i className="fa-solid fa-arrow-right" />
                      </span>
                    </Link> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about2-section-area ">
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
                      marginBottom: "70px",
                      marginTop: "70px",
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
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about2-section-area vision-down ">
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
                      marginBottom: "10px",
                      marginTop: "70px",
                    }}
                  >
                    <h1
                      className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                      style={{ paddingTop: "40px" }}
                    >
                      Next-Generation Security Solutions for Superior Data
                      Protection
                    </h1>
                    <div className="hippamain">
                      <div className="hippaimage">
                        <img
                          src="/assets/images/contact/hippaImage.png"
                          alt=""
                        />
                      </div>

                      <div className="hippaparagraph">
                        {" "}
                        <p className="font-outfit font-16 lineh-26 color-17 weight-500">
                          As electronic health records (EHRs) and digital health
                          systems are increasingly integrated, there's an
                          imperative for robust security measures to safeguard
                          patient data against unauthorized access, breaches, or
                          cyberattacks. The Health Insurance Portability and
                          Accountability Act (HIPAA) furnishes guidelines for
                          establishing safeguards and controls to ensure the
                          confidentiality, integrity, and availability of
                          electronic PHI.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
                      marginBottom: "10px",
                      marginTop: "40px",
                    }}
                  >
                    <h1
                      className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                      // style={{ paddingTop: "40px" }}
                    >
                      Our Partners in Patient Data Protection Platform
                    </h1>
                    <div className="hippamain">
                      <div className="micro-two">
                        {" "}
                        <h4 className="font-outfit font-22 lineh-26 color-17 weight-500 margin-b10">
                          Microsoft Azure
                        </h4>
                        <p
                          className="font-outfit font-16 lineh-26 color-17 weight-500"
                          style={{ paddingBottom: "40px" }}
                        >
                            Microsoft Azure's robust compliance certifications,
                      including HIPAA, underscore its dedication to adhering to
                      industry standards and regulatory frameworks governing
                      patient data management. Azure further aids healthcare
                      organizations in navigating compliance requirements by
                      offering compliance tools and resources.
                        </p>
                      </div>
                      <div className="hippaimage">
                        <img
                          src="/assets/images/contact/microsoft.png"
                          alt=""
                          className="microsoftimage"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>





          {/* <div
            className="about2-section-area vision-down "
            style={{ paddingBottom: "85px", paddingTop: "85px" }}
          >
            <div className="container">
              <div className="row ">
                <div
                  className="col-lg-6"
                  data-aos="fade-center"
                  data-aos-duration={800}
                >
                  <div
                    className="about-2-textarea"
                    style={{
                      textAlign: "left",
                      marginBottom: "10px",
                    }}
                  >
                    <h1
                      className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                    >
                      Next-Generation Security Solutions for Superior Data
                      Protection
                    </h1>
                    <div className="hippamain2">
                      <div className="hippaimage2">
                        <img
                          src="/assets/images/contact/hippaImage.png"
                          alt=""
                        />
                      </div>

                      <div className="hippaparagraph2">
                        {" "}
                        <p className="font-outfit font-16 lineh-26 color-17 weight-500">
                          As electronic health records (EHRs) and digital health
                          systems are increasingly integrated, there's an
                          imperative for robust security measures to safeguard
                          patient data against unauthorized access, breaches, or
                          cyberattacks. The Health Insurance Portability and
                          Accountability Act (HIPAA) furnishes guidelines for
                          establishing safeguards and controls to ensure the
                          confidentiality, integrity, and availability of
                          electronic PHI.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-6"
                  data-aos="fade-center"
                  data-aos-duration={800}

                >
                  <div
                    className="about-2-textarea"
                    style={{
                      textAlign: "left",
                      marginBottom: "10px",
                      flexDirection:'column',
                      display:'flex',
                      justifyContent:'space-between',
                    
                    }}
                  >
                    <h1
                      className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20"
                      data-aos="fade-left"
                      data-aos-duration={1000}
                    >
                      Our Partners in Patient Data Protection Platform
                    </h1>
                    <div className="hippamain2">
                      <div className="hippaimage2">
                        <img
                          src="/assets/images/contact/hippaImage.png"
                          alt=""
                        />
                      </div>

                      <div className="hippaparagraph2">
                        {" "}
                        <p className="font-outfit font-16 lineh-26 color-17 weight-500">
                        Microsoft Azure's robust compliance certifications,
                      including HIPAA, underscore its dedication to adhering to
                      industry standards and regulatory frameworks governing
                      patient data management. Azure further aids healthcare
                      organizations in navigating compliance requirements by
                      offering compliance tools and resources.
                          
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          {/*===== MISSION END=======*/}
          {/*===== VISSION STARTS=======*/}
          {/* <div className="vission-section-area section-padding5">
            <img
              src="/assets/images/elementor/elementor23.png"
              alt=""
              className="elementor24"
            />
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="vission-textarea">
                    <h1 className="font-48 lineh-56 font-lora weight-600 color-29 margin-b20">
                      The First Choice For Your Problem
                    </h1>
                    <p className="font-16 lineh-26 weight-500 color-30 margin-b24">
                      We understand that every case is unique. That's why we
                      take the time to listen to your concerns and tailor our
                      services to your specific situation, ensuring the best
                      possible outcomes.
                    </p>
                    <div className="border7 margin-b20" />
                    <div className="nav-section-area">
                      <ul
                        className="nav nav-pills mb-3"
                        id="pills-tab"
                        role="tablist"
                      >
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link active nav-btn1"
                            id="pills-home-tab"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-home"
                            type="button"
                            role="tab"
                            aria-controls="pills-home"
                            aria-selected="true"
                          >
                            Our Vission
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link nav-btn1"
                            id="pills-profile-tab"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-profile"
                            type="button"
                            role="tab"
                            aria-controls="pills-profile"
                            aria-selected="false"
                          >
                            Our History
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link nav-btn1"
                            id="pills-contact-tab"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-contact"
                            type="button"
                            role="tab"
                            aria-controls="pills-contact"
                            aria-selected="false"
                          >
                            Why Choose Us
                          </button>
                        </li>
                      </ul>
                      <div className="tab-content" id="pills-tabContent">
                        <div
                          className="tab-pane fade show active"
                          id="pills-home"
                          role="tabpanel"
                          aria-labelledby="pills-home-tab"
                          tabIndex={0}
                        >
                          <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                            <span className="weight-700 color-29">
                              Personalized Approach:
                            </span>{" "}
                            We understand that every case unique. That's why we
                            take the time to listen to your concerns and tailor
                            our services to your specific situation.
                          </p>
                          <p className="font-ks font-16 weight-500 lineh-26 color-30">
                            <span className="weight-700 color-29">
                              Client-Centric:
                            </span>{" "}
                            Your satisfaction is our priority. We maintain to
                            open communication, keeping you informed at every
                            step of the process. Your questions and feedback are
                            always welcome.
                          </p>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="pills-profile"
                          role="tabpanel"
                          aria-labelledby="pills-profile-tab"
                          tabIndex={0}
                        >
                          <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                            <span className="weight-700 color-29">
                              Personalized Approach:
                            </span>{" "}
                            We understand that every case unique. That's why we
                            take the time to listen to your concerns and tailor
                            our services to your specific situation.
                          </p>
                          <p className="font-ks font-16 weight-500 lineh-26 color-30">
                            <span className="weight-700 color-29">
                              Client-Centric:
                            </span>{" "}
                            Your satisfaction is our priority. We maintain to
                            open communication, keeping you informed at every
                            step of the process. Your questions and feedback are
                            always welcome.
                          </p>
                        </div>
                        <div
                          className="tab-pane fade"
                          id="pills-contact"
                          role="tabpanel"
                          aria-labelledby="pills-contact-tab"
                          tabIndex={0}
                        >
                          <p className="font-ks font-16 weight-500 lineh-26 margin-b20 color-30">
                            <span className="weight-700 color-29">
                              Personalized Approach:
                            </span>{" "}
                            We understand that every case unique. That's why we
                            take the time to listen to your concerns and tailor
                            our services to your specific situation.
                          </p>
                          <p className="font-ks font-16 weight-500 lineh-26 color-30">
                            <span className="weight-700 color-29">
                              Client-Centric:
                            </span>{" "}
                            Your satisfaction is our priority. We maintain to
                            open communication, keeping you informed at every
                            step of the process. Your questions and feedback are
                            always welcome.
                          </p>
                        </div>
                      </div>
                    </div>
                    <Link
                      href="/servicev1"
                      className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 margin-t32"
                    >
                      Get Started Now
                      <span>
                        <i className="fa-solid fa-arrow-right" />
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="vissionimages">
                    <img
                      src="/assets/images/sectionimg/vissionimg.png"
                      alt=""
                    />
                    <img
                      src="/assets/images/elementor/elementor17.png"
                      alt=""
                      className="elementor-23 keyframe3"
                    />
                  </div>
                </div>
              </div>
            </div>
            <img
              src="/assets/images/elementor/elementor23.png"
              alt=""
              className="elementor25"
            />
          </div> */}
          {/*===== VISSION END=======*/}
          {/*===== TEAM STARTS=======*/}
          <div className="team1-section-area section-padding8">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="team-section-textarea text-center margin-b60">
                    {/* <span className="about3span font-ks lineh-16 font-16 weight-600 color-29 d-inline-block margin-b24">
                      Our Expert Attorneys
                    </span> */}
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
                        <img src="/assets/images/icons1/image-028.jpg" alt="" />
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
                          {/* <li><Link href="#"><i className="fa-brands fa-linkedin" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-instagram" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-facebook-f" /></Link></li> */}
                        </ul>
                      </div>
                    </div>
                    <div className="team11-textarea">
                      <div className="teamsname">
                        <p className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12">
                          {" "}
                          Prem Kumar{" "}
                        </p>
                        <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                          Chairman/Co-Founder
                        </p>
                      </div>
                      {/* <div className="shareicon">
                                        <Link href="#"><i className="fa-solid fa-share-nodes" /></Link>
                                    </div> */}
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
                          src="/assets/images/icons1/IMG-20240301-WA0001-removebg-preview.png"
                          alt=""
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
                          {/* <li><Link href="#"><i className="fa-brands fa-linkedin" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-instagram" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-facebook-f" /></Link></li> */}
                        </ul>
                      </div>
                    </div>
                    <div
                      className="team11-textarea "
                      style={{
                        position: "absolute",
                        width: "381px",
                        left: "4%",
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
                      {/* <div className="shareicon">
                                        <Link href="#"><i className="fa-solid fa-share-nodes" /></Link>
                                    </div> */}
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
                        <img src="/assets/images/icons1/raju sir.png" alt="" />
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
                          {/* <li><Link href="#"><i className="fa-brands fa-linkedin" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-instagram" /></Link></li>
                                            <li><Link href="#"><i className="fa-brands fa-facebook-f" /></Link></li> */}
                        </ul>
                      </div>
                    </div>
                    <div className="team11-textarea ">
                      <div className="teamsname">
                        <p className="font-outfit font-20 lineh-26 weight-600 colorhp12 d-inline-block margin-b12">
                          Mike Lazar
                        </p>
                        <p className="font-outfit font-16 lineh-16 weight-400 colorhp11">
                          CFO/Co-Founder
                        </p>
                      </div>
                      {/* <div className="shareicon">
                                        <Link href="#"><i className="fa-solid fa-share-nodes" /></Link>
                                    </div> */}
                    </div>
                  </div>
                </div>

                {/* 
                        <div className="col-lg-4 margin-b30 col-md-6">
                  <div className="project-item-two" style={{display:'flex',justifyContent:'center',flexDirection:'column',alignItems:'center'}}>
                    <div className="project-thumb-two" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                      <img  src="/assets/images/icons1/image-028.jpg" alt="" />
                    </div>
                    <div className="project-content-two" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                      <div>

                      </div>
                      <ul>
                      <li>
                      <a href="https://www.linkedin.com/in/prem-kumar-p-b8488727/	"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                      </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-x-twitter" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-facebook" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-instagram" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-linkedin" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="team-pera text-center margin-t">
                      <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                        <Link href="#" className="color-29">
                        Prem Kumar 
                        </Link>
                      </h1>
                      <p className="font-16 lineh-16 weight-500 color-30 font-ks">
                      Chairman/Co-Founder
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 margin-b30 col-md-6">
                  <div className="project-item-two" style={{display:'flex',justifyContent:'center',flexDirection:'column',alignItems:'center'}}>
                    <div className="project-thumb-two" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                      <img  src="/assets/images/icons1/image-027.jpg" alt=""  style={{width:'90%',height:'362px'}}/>
                    </div>
                    <div className="project-content-two" style={{display:'flex',justifyContent:'center',alignItems:'center',width:'62%'}}>
                      <ul>
                      <li>
                      <a
                      
                      href="https://www.linkedin.com/in/sanjeeth-jayapalan-50871b122/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app	"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                      </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-x-twitter" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-facebook" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-instagram" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-linkedin" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="team-pera text-center margin-t">
                      <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                        <Link href="#" className="color-29">
                        Sanjeeth Jayabalan
                        </Link>
                      </h1>
                      <p className="font-16 lineh-16 weight-500 color-30 font-ks">
                      CEO/Co-Founder
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 margin-b30 col-md-6">
                  <div className="project-item-two"  style={{display:'flex',justifyContent:'center',flexDirection:'column',alignItems:'center'}}>
                    <div className="project-thumb-two" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                      <img src="/assets/images/icons1/IMG20240221185947.jpg" alt="" />
                    </div>
                    <div className="project-content-two" style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
                      <ul>
                      <li>
                      <a href="https://www.linkedin.com/in/mike-lazar-191165270/"
                      target="blanlk"
                      >
                          <i className="fa-brands fa-linkedin" />
                        </a>
                          
                      </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-x-twitter" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-facebook" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-instagram" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-linkedin" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="team-pera text-center margin-t">
                      <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                        <Link href="#" className="color-29">
                        Mike Lazar
                        </Link>
                      </h1>
                      <p className="font-16 lineh-16 weight-500 color-30 font-ks">
                      COO/Co-Founder
                      </p>
                    </div>
                  </div>
                </div> */}
                {/* <div className="col-lg-3 margin-b30 col-md-6">
                  <div className="project-item-two">
                    <div className="project-thumb-two">
                      <img src="/assets/images/sectionimg/team3.png" alt="" />
                    </div>
                    <div className="project-content-two">
                      <ul>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-x-twitter" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-facebook" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-instagram" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-brands fa-linkedin" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="team-pera text-center margin-t">
                      <h1 className="font-lora font-24 lineh-24 color-29 weight-600 margin-b12">
                        <Link href="/team" className="color-29">
                          Warren Predovic
                        </Link>
                      </h1>
                      <p className="font-16 lineh-16 weight-500 color-30 font-ks">
                        Technology Consultantst
                      </p>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
          {/* <Team3/> */}
          {/*===== TEAM END=======*/}
          {/*===== CTA STARST=======*/}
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
          {/*===== CTA END=======*/}
        </div>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
      </Layout>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-592TFMH6"
          height={0}
          width={0}
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>
    </>
  );
}
