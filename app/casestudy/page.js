import VideoPopup from "@/components/elements/VideoPopup";
import Layout from "@/components/layout/Layout";
import Cta3 from "@/components/sections/Cta3";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Case Study">
        <div>
          <div className="blogleft-section-area section-padding5">
            <div className="container">
              <div className="row">
                <div className="col-lg-1" />
                <div className="col-lg-10">
                  <div className="blogleftinner3-area p-0">
                    <img
                      src="/assets/images/sectionImage1/casestudy.png"
                      alt=""
                      className="w-100 innerimg"
                      style={{ marginBottom: "20px" }}
                    />
                    {/* <div className="afteralex-area">
                      <div className="alex">
                        <img src="/assets/images/sectionimg/alex1.png" alt="" />
                        <Link href="#" className="color-29">
                          <p className="font-ks font-16 lineh-24 weight-600 color-29">
                            Alex Robartson
                          </p>
                        </Link>
                      </div>
                      <div className="alex">
                        <img src="/assets/images/icons/daterane.png" alt="" />
                        <Link
                          href="#"
                          className="font-16 lineh-16 font-ks weight-600 color-29"
                        >
                          05 Jun 2023
                        </Link>
                      </div>
                      <div className="alex">
                        <img src="/assets/images/icons/tag1.png" alt="" />
                        <Link href="#" className="color-29">
                          <p className="font-ks font-16 lineh-24 weight-600 color-29">
                            Business Evaluation
                          </p>
                        </Link>
                      </div>
                      <div className="alex alex1">
                        <img src="/assets/images/icons/cmnt1.svg" alt="" />
                        <Link href="#" className="color-29">
                          <p className="font-ks font-16 lineh-24 weight-600 color-29">
                            2 Comments
                          </p>
                        </Link>
                      </div>
                    </div> */}
                    <h1 className="font-outfit font-30 lineh-50 weight-600 color-29 margin-b20">
                      Precision Coding Challenge: EHR Manual Input and Revenue
                      Optimization.
                    </h1>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  ">
                      Outline: Transforming Healthcare Revenue with Automated
                      Coding Accuracy
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  ">
                      Customer: US Healthcare Providers & Medical Coders
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  ">
                      Company: EncipherHealth
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  ">
                      Industry: Healthcare
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17 margin-b20 ">
                      Author: Santhosh Gopynadhan
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  margin-b20">
                      A healthcare provider was grappling with manual coding
                      challenges within Electronic Health Record (EHR) clinical
                      notes, resulting in inaccurate Risk Adjustment Factor
                      (RAF) scores. This affected the provider's ability to
                      optimize revenue and deliver precise patient risk
                      assessments.
                    </p>
                    <h3 className="font-ks fotn-10 weight-500 lineh-26 color-30 margin-b20 " style={{color:"black"}}>
                      Previous Scenario:
                    </h3>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Chronic Congestive Heart Failure (ICD-10: I50.22):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 85
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.323
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Diabetes Mellitus Type 2 without Complications (ICD-10:
                        E11.9):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 19
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.104
                          </li>
                        </ol>
                      </li>
                    </ul>
                    <h2 className="font-ks fotn-10 weight-500 lineh-26 color-30 margin-b20" style={{color:"black"}}>
                      InAccurate Risk Adjustment Factor:
                    </h2>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        //   style={{ listStyleType: "disc" }}
                      >
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Calculated RAF Score: 0.427
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Annual Revenue: $4,852
                          </li>
                        </ol>
                      </li>
                    </ul>
                    <h4 className="font-ks fotn-16 weight-500 lineh-26 color-30 margin-b20" style={{color:"black"}}>
                      Solution: Implementing Automated Coding Accuracy
                    </h4>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17">
                      (Intelligence-Powered Discovery and Reconciliation)
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  margin-b20">
                      To address this challenge, the healthcare providers were
                      given an automated coding solution to enhance accuracy and
                      streamline the coding process.
                    </p>
                    <h3 className="font-ks fotn-10 weight-500 lineh-26 color-30  margin-b20" style={{color:"black"}}>
                      Key Benefits of the Solution:
                    </h3>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        <h4 className="font-outfit font-16  color-17">
                          Precision in Diagnostic Coding:
                        </h4>
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Automated coding ensures precise mapping of ICD-10
                            codes, improving the accuracy of RAF scores.
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        <h4 className="font-outfit font-16  color-17">
                          Efficiency Gains
                        </h4>
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            The automated system significantly reduces the time
                            and effort required for manual coding, enhancing
                            overall operational efficiency.
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        <h4 className="font-outfit font-16  color-17">
                          Revenue Optimization:
                        </h4>
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            By eliminating inaccuracies, the provider can now
                            achieve a more reliable Risk Adjustment Factor,
                            leading to improved revenue generation.
                          </li>
                        </ol>
                      </li>
                    </ul>
                    <h3 className="font-ks fotn-10 weight-500 lineh-26 color-30 margin-b20 " style={{color:"black"}}>
                      Results:
                    </h3>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        (In)Accurate Risk Adjustment Factor:
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Improved RAF Score: The automated system ensures a
                            more accurate RAF Score, reflecting the true risk
                            profile of patients.
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        Annual Revenue Transformation:
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Transformed Annual Revenue: The provider now
                            experiences a substantial increase in annual
                            revenue, unlocking the true potential of accurate
                            risk assessments.
                          </li>
                        </ol>
                      </li>
                    </ul>

                    <h2 className="font-ks fotn-10 weight-500 lineh-26 color-30 margin-b20 " style={{color:"black"}}>
                      After implementing AI tool
                    </h2>
                    <h3 className="font-ks fotn-16 weight-500 lineh-26 color-30 margin-b20 " style={{color:"black"}}>
                      Current Scenario:
                    </h3>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Chronic Congestive Heart Failure (ICD-10: I50.22):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 85
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.323
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Diabetes Mellitus Type 2 with Diabetic Nephropathy
                        (ICD-10: E11.21):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 18
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.3184
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Morbid Obesity (ICD-10: E66.01):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 22
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.273
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "disc" }}
                      >
                        Cirrhosis of the Liver; Unspecific (ICD-10: K74.60):
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            RAF Score: 28
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "decimal" }}
                          >
                            HCC Weight: 0.390
                          </li>
                        </ol>
                      </li>
                    </ul>
                    <h2 className="font-ks fotn-16 weight-500 lineh-26 color-30 margin-b20" style={{color:"black"}}>
                      Accurate Risk Adjustment Factor:
                    </h2>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        //   style={{ listStyleType: "disc" }}
                      >
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Calculated RAF Score: 1.304
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Annual Revenue: $14,819
                          </li>
                        </ol>
                      </li>
                    </ul>
                    <h2 className="font-ks fotn-16 weight-500 lineh-26 color-30 margin-b20" style={{color:"black"}}>
                      Net Impact:
                    </h2>
                    <ul
                      className="font-outfit font-16  color-17 margin-b20 "
                      style={{ marginLeft: "30px" }}
                    >
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        Real-Time Risk Adjustment
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Accurate ICD-10/HCC
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            M.E.A.T Compliance
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        Coder Assist
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Increases Coder Productivity 3X+
                          </li>
                        </ol>
                      </li>
                      <li
                        className="font-outfit font-16  color-17 "
                        style={{ listStyleType: "decimal" }}
                      >
                        Provider Revenue Impact
                        <ol>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Eliminates Provider Abrasion
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Less than 10 minutes per member per year to close
                            gaps EHR
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Agnostic In-App Concurrent to Patient Encounter
                          </li>
                          <li
                            className="font-outfit font-16  color-17 "
                            style={{ listStyleType: "disc" }}
                          >
                            Net Risk Adjustment Factor = ~$10K per Patient
                          </li>
                        </ol>
                      </li>
                    </ul>
                    {/* <img
                      src="/assets/images/icons1/EncipherHealth Overview 1_page-0007.png"
                      alt=""
                      className="w-100 innerimg margin-b20" 
                    /> */}
                    <h2 className="font-ks fotn-16 weight-500 lineh-26 color-30 margin-b20" style={{color:"black"}}>
                      Conclusion:
                    </h2>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  margin-b20">
                      The implementation of real-time risk adjustment, featuring
                      accurate ICD-10/HCC mapping, M.E.A.T. compliance, and
                      coder assist, has proven to be transformative for
                      healthcare providers. The substantial increase in coder
                      productivity, a threefold improvement, underscores the
                      efficiency gains achieved through this solution. Moreover,
                      the positive impact on provider revenue and the
                      elimination of provider abrasion demonstrate the system's
                      comprehensive success.
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17  margin-b20">
                      The remarkable efficiency of closing gaps in patient
                      records in less than 10 minutes per member per year
                      signifies a shift towards streamlined and patient-centric
                      healthcare operations. The EHR agnosticism and in-app
                      concurrent functionality, ensuring real-time adjustments
                      during patient encounters, showcase the adaptability and
                      integration capabilities of this innovative solution.
                    </p>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-17 margin-b20">
                      In a healthcare landscape where precision, compliance, and
                      efficiency are paramount, this real-time risk adjustment
                      solution emerges as a beacon of success, empowering
                      providers to navigate the complexities of coding,
                      compliance, and revenue management with unprecedented
                      effectiveness.
                    </p>

                    <div className="border30" />

                    {/* <img
                      src="/assets/images/sectionimg/blogleftimg2.png"
                      alt=""
                      className="w-100 innerimg"
                    /> */}
                    {/* <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t32">
                      Organizational Development And Leadership Consulting
                    </h1>
                    <p className="font-ks fotn-16 weight-500 lineh-26 color-30  margin-b20">
                      With years of experience across a diverse range of
                      industries, we understand the challenges you face. Our
                      proven track record of delivering results speaks to our
                      commitment to excellence. Whether you're a startup seeking
                      to disrupt the market or an established corporation
                      looking to streamline operations, our tailored approach
                      ensures that your unique needs are met.
                    </p> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Share your expert insights, tips, and advice
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Detail your consulting process and methodology
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            Include a contact form for visitors to submit
                            inquiries
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="checkservice-area m-0">
                      <ul>
                        <li>
                          <p className="font-ks font-16 lineh-16 weight-600 color-29">
                            <span>
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                              />
                            </span>
                            List the industries you specialize in and have
                            experience with
                          </p>
                        </li>
                      </ul>
                    </div> */}
                    {/* <div className="peragraph-pera peragraeabg">
                      <p className="font-16 font-ks font-16 lineh-26 weight-500 color ts">
                        Don't just take our word for it. Explore our case
                        studies to see how we've transformed to be businesses
                        like yours. Discover how we've helped companies increase
                        market share, boost a revenues, and enhance their
                        competitive edge. Digital Transformation: Leverage
                        technology to transform your business and meet evolving
                        customer demands.
                      </p>
                    </div> */}
                    {/* <div className="row align-items-center">
                      <div className="col-lg-6">
                        <div className="moda-blog-area">
                          <div className="modal-img">
                            <img
                              src="/assets/images/sectionimg/modalimg1.png"
                              alt=""
                            />
                          </div>
                          <VideoPopup />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="modal-textarea">
                          <h1 className="font-24 font-lora weight-500 color-29 margin-b20">
                            Unleash Your Business Potential
                          </h1>
                          <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">
                            {" "}
                            These titles can help create a compelling narrative
                            that encourages visitors to explore further and
                            engage with your business.
                          </p>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  Business Planning
                                </p>
                              </li>
                            </ul>
                          </div>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  International Business{" "}
                                </p>
                              </li>
                            </ul>
                          </div>
                          <div className="checkservice-area">
                            <ul>
                              <li>
                                <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                  <span>
                                    <img
                                      src="/assets/images/icons/check1.png"
                                      alt=""
                                    />
                                  </span>
                                  Business Finance Planning
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    {/* <div className="border30 borderpadding" /> */}
                    {/* <div className="postsocial-area">
                      <div className="posttags">
                        <ul>
                          <li>
                            <p className="font-ks fon-16 lineh-16 weight-600 color-29">
                              Post Tags:
                            </p>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Consulting
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Business
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              className="font-ks font-16 lineh-16 weight-500 color-29"
                            >
                              Finance
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="share-area">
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
                      </div>
                    </div> */}
                    {/* <div className="boredr30 borderpadding1" /> */}
                    {/* <h1 className="font-24 weight-600 color-29 font-lora ">
                      Blog Comments (2)
                    </h1> */}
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
                            <Link href="#" className="color-29">
                              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                Matthew Larson
                              </h1>
                            </Link>
                            <Link href="#" className="color-30">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                08 May 2023
                              </p>
                            </Link>
                          </div>
                        </div>
                        <Link href="#" className="color-30">
                          <span className="font-ks font-16 weight-600 color-29 lineh-20">
                            <i className="fa-solid fa-reply" />
                            Reply
                          </span>
                        </Link>
                      </div>
                      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                        As a small business owner, I was struggling to identify
                        the best growth strategies. Your Consulting Firm Name]
                        provided game-changing insights that not only increased
                        my revenue but also helped me optimize my operations.{" "}
                      </p>
                    </div> */}
                    {/* <div className="reply-section-area">
                      <div className="replyfleex-area">
                        <div className="repl-boxarea">
                          <div className="replyimg">
                            <img
                              src="/assets/images/sectionimg/replyiimg2.png"
                              alt=""
                            />
                          </div>
                          <div className="reply-text">
                            <Link href="#" className="color-29">
                              <h1 className="font-lora font-20 lineh-20 weight-600 color-29 margin-b13">
                                Sergio Daugherty
                              </h1>
                            </Link>
                            <Link href="#" className="color-30">
                              <p className="font-ks font-16 lineh-26 weight-500 color-30">
                                08 Sep 2023
                              </p>
                            </Link>
                          </div>
                        </div>
                        <span className="font-ks font-16 weight-600 color-29 lineh-20">
                          <i className="fa-solid fa-reply" />
                          Reply
                        </span>
                      </div>
                      <p className="font-ks font-16 lineh-26 weight-500 color-30 ">
                        As a small business owner, I was struggling to identify
                        the best growth strategies. Your Consulting Firm Name]
                        provided game-changing insights that not only increased
                        my revenue but also helped me optimize my operations.{" "}
                      </p>
                    </div> */}
                    {/* <div className="blogontact-section-area">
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
                            <input type="text" placeholder="First Name" />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="text"
                              placeholder="Last Name"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="email"
                              placeholder="Email"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="bloginput">
                            <input
                              type="number"
                              placeholder="Phone"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="bloginput">
                            <input
                              type="text"
                              placeholder="Subject"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="bloginput">
                            <textarea
                              cols={30}
                              rows={10}
                              placeholder="Message"
                              className="font-ks"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12 text-right">
                          <div className="textbtn">
                            <button
                              type="submit"
                              className="quitobtn font-ks font-16 lineh-16 weight-700 color text-right"
                            >
                              Submit Now{" "}
                              <span>
                                <i className="fa-solid fa-arrow-right" />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div> */}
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
                    <h1 className="font-lora font-40 lineh-50 weight-600 color-29">
                      Read Our More Blog
                    </h1>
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
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Investment strategies: Building wealth with confidence
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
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
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Retirement planning: Securing your golden years
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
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
                          <p className="font-Ks font-16 weight-500 color-ni lineh-26">
                            02 Nov 2023
                          </p>
                        </Link>
                      </div>
                      <Link
                        href="/blogmiddle"
                        className="font-lora font-24 lineh-30 weight-500 color-ni margin-b d-inline-block link-hover"
                      >
                        Building an emergency fund: Financial safety net consult
                      </Link>
                      <p className="font-16 font-Ks lineh-26 weight-500 color-26 margin-b">
                        We take pride in the success stories of our clients and
                        the trust they place in consult.
                      </p>
                      <Link
                        href="/blogmiddle"
                        className="font-Ks font-16 lineh-16 color-29 weight-700  d-inline-block laearnmore2"
                      >
                        Learn More{" "}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          {/*===== BLOGLEFT BLOG END=======*/}
          {/*===== CTA STARST=======*/}
          <Cta3 />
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
        </div>
      </Layout>
    </>
  );
}
