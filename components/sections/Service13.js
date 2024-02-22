import Link from "next/link";
import Cta3 from "./Cta3";
import { useEffect, useState } from "react";
import ScheduleEvents from "@/app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
import { useLottie } from "lottie-react";
import animationData from "@/util/112581-about-us.json";

export default function Service13() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenMobile, setIsModalOpenMobile] = useState(false);

  useEffect(() => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const encodedParams = urlParams.get("params");
    console.log(window.innerWidth)
    if(encodedParams == "scheduledemo"){
      if(window.innerWidth <1200){
        setIsModalOpenMobile(true)
      }else{
        setIsModalOpen(true);
      }
    }

  }, []);
  const options = {
    animationData: animationData,
    loop: true
  };

  const { View } = useLottie(options);
  return (
    <>
       <div className="about7-section-area section-padding5 margin-b40 margin-t50">
        <div className="container">
          <div className="row align-items-center">
           
            <div
              className="col-lg-6"
              data-aos="fade-left"
              data-aos-duration={1400}
            >
              <div className="about-7textarea">
                {/* <span className="about-span font-ks font-16 lineh-16 weight-600 color-ks1">
                  About Us
                </span> */}
                <h1
                  className="font-lora font-44 lineh-52 weight-500 color-h7 margin-b20"
                  data-aos="fade-left"
                  data-aos-duration={1200}
                >
                  Secure your family's future with expert estate planning
                </h1>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                  Expert counsel for businesses to make informed decisions,
                  manage risks, and achieve growth. Comprehensive contract
                  support, from drafting to consult negotiation, safeguarding
                  your agreements.
                </p>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Financial Freedom Consulting
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Money Management Consulting
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Next Genaration Accounting
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i className="fa-solid fa-check" />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Short-Range Finance Planning
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-t28">
                  Explain your approach to mediation and arbitration for
                  efficient conflict resolution. Introduce key members of your
                  legal team, including.
                </p>
                <div data-aos="fade-up" data-aos-duration={1400}>
                  <Link
                    href="/about"
                    className="font-ks font-16 weight-700 color lineh-16 shedulebtn3 margin-t32"
                  >
                    More About Us
                  </Link>
                </div>
              </div>
            </div>
            <div
              className="col-lg-6"
              data-aos="zoom-out"
              data-aos-duration={1000}
            >
              {/* <div className="about7-images">
                <img
                  src="/assets/images/sectionimg/about7-img1.png"
                  alt=""
                  className="about7images"
                />
                <img
                  src="/assets/images/elementor/elementor44.png"
                  alt=""
                  className="elementors10 keyframe3"
                />
              </div> */}
               <div className="card-img-left justify-content-center row-cols-sm-1 "
                data-aos='fade-down-right'>
             
                {View}
              </div>
            </div>
            {/* background: linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%); */}
          </div>
        </div>
      </div>
      <div className="service10-section-area section-padding8">
        <img
          src="/assets/images/icons2/semicircle.png"
          alt=""
          className="elementors62"
        />
        {/* product ------------------------------------------------------------------------------- */}
     
        {/* product ------------------------------------------------------------------------------- */}
        <div className="container">
          <div className="row">
            <div className="col-lg-6 m-auto" style={{ width: "100%" }}>
              <div className="service10-header text-center margin-b40 ">
                {/* <span className="font-16 lineh-16 weight-600 color-h10 about10span d-inline-block margin-b20">
                  Our Service
                </span> */}
                <h1 className="font-outfit font-18 lineh-26 color-17 weight-500 ">
                  The Hierarchical Condition Category coding (HCC) process plays
                  a vital role in ensuring accurate payments for health plans.
                  HCC codes are employed by Medicare Advantage plans to
                  categorize health status using diagnostic codes found in
                  medical records. This constitutes a crucial step in enhancing
                  risk adjustment and increasing payment accuracy.
                </h1>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-lg-6 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1000}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe4 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                      style={{ height: "60px" }}
                      src="/assets/images/icons1/CAICell.png"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-outfit font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Cogent AI
                </Link>
                <p className="font-outfit font-20 weight-500  lineh-26  margin-b10 ts">
                  Cogent AI, a ProviderAssist designed for concurrent assessment
                  of clinical documentation within Electronic Health Record
                  (EHR) systems in real-time.
                </p>

                

                <ul
                  className="font-outfit font-20 weight-500  lineh-26  margin-b10 ts "
                  style={{ marginLeft: "30px" }}
                >
                  <li
                    className="font-outfit font-16  color-17 "
                      // style={{ listStyleType: "disc" }}
                  >
                    <ol>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b10 ts "
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        It swiftly identifies coding and documentation
                        deficiencies during patient encounters.
                      </li>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b10 ts"
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        The system evaluates the severity of each patient's
                        condition and recommends actions for their care.
                      </li>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b10 ts "
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        Cogent AI aligns clinical documentation with M.E.A.T.
                        criteria for HCC codes, streamlining daily coding tasks
                        for healthcare providers.
                      </li>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b10 ts "
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        By ensuring accuracy in documentation, Cogent AI
                        enhances efficiency and compliance in healthcare coding
                        workflows.
                      </li>
                    </ol>
                  </li>
                </ul>

                {/* <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span>
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link> */}
              </div>
            </div>
            <div
              className="col-lg-6 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1000}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe4 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                      style={{ height: "40px" }}
                      src="/assets/images/icons1/sedatecell.png"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-outfit font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Sedate AI
                </Link>
                <p className="font-outfit font-20 weight-500  lineh-26  margin-b10 ts">
                  Sedate AI swiftly identifies crucial components including the
                  Anesthesia Procedure , Diagnosis, Postoperative Pain Blocks,
                  and other relevant Anesthesia-related codes.
                </p>

                <ul
                  className="font-outfit font-20 weight-500  lineh-26  margin-b10 ts "
                  style={{ marginLeft: "30px" }}
                >
                  <li
                    className="font-outfit font-16  color-17 "
                      // style={{ listStyleType: "disc" }}
                  >
                    <ol>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b15 ts "
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                      Ensures precise ASA code determination from sparse inputs, primarily handling handwritten Anesthesia procedure records 
                      </li>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b15 ts"
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        Adheres to rules specified by clients, as well as common
                        Anesthesia procedures such as prioritizing the highest
                        base value ASA code, which are tailored to each client's
                        requirements.
                      </li>
                      <li
                        className="font-outfit font-16 weight-500  lineh-26 textStart  margin-b10 ts "
                        style={{ listStyleType: "disclosure-closed" }}
                      >
                        All functionalities available in Cogent AI seamlessly
                        integrate into this system, encompassing features like
                        Allocation, Auditing, Flags, Communication, and more
                      </li>
                    </ol>
                  </li>
                </ul>

                {/* <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span>
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link> */}
              </div>
            </div>
            <div className="mission-area-starts section-padding5">
              <div className="">
                <div className="row">
                    <div
                      className="col-lg-6"
                      data-aos="fade-right"
                      data-aos-duration={800}
                    >
                      <div className="">
                        <span className="font-16 font-outfit weight-500 lineh-16 color36 d-inline-block consultingspan margin-b20">
                          Advantage
                        </span>

                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={800}
                        >
                          <div className="about5-authorarea margin-t30">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Minimize the time span of HCC code inspection in the patient’s chart.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Tackle coding complexities with precision, leveraging OCR, AI,ML, and NLP.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Provides a searchable database of all past inspections.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Provides an automated platform for the coders to validate the patient’s charts.
                              </a>
                            </div>
                          </div>
                        </div>                      
                      </div>
                    </div>
                    <div
                      className="col-lg-6"
                      data-aos="fade-right"
                      data-aos-duration={800}
                    >
                      <div className="">
                        <span className="font-16 font-outfit weight-500 lineh-16 color36 d-inline-block consultingspan margin-b20">
                          Advantage
                        </span>

                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={800}
                        >
                          <div className="about5-authorarea margin-t30">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Efficiency reduces file processing time.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Secure channels fortify data protection.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Efficient tracking streamlines file oversight.
                              </a>
                            </div>
                          </div>
                        </div>
                        <div
                          className="animationcss"
                          data-aos="fade-right"
                          data-aos-easing="linear"
                          data-aos-duration={600}
                        >
                          <div className="about5-authorarea margin-t32">
                            <div className="author0mages mtop-3">
                              <img
                                src="/assets/images/icons/check1.png"
                                alt=""
                                className="ts"
                              />
                            </div>
                            <div className="about5-authortext">
                              <a className="font-15 weight-600 color37 d-inline-block font-outfit ts">
                              Holistic overview fosters proactive management.
                              </a>
                            </div>
                          </div>
                        </div>                      
                      </div>
                    </div>
                </div>
              </div>
            </div>
            {/* <div
              className="col-lg-6 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1200}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                   
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe3 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                     style={{ height: "50px" }}
                      src="/assets/images/icons1/risk-management_9188094.png"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-lora font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Error Scrutiny
                </Link>
                <p className="font-outfit font-16 weight-500 color-p10 lineh-26 margin-b24 ts">
                  Ensuring meticulous scrutiny of medical records is paramount
                  for identifying missing diagnoses or potential errors.
                  Healthcare professionals diligently cross-check documentation,
                  collaborating with providers and utilizing decision support
                  tools. Regular audits and ongoing education uphold accuracy,
                  facilitating enhanced patient care and compliance with coding
                  standards. Vigilant monitoring not only safeguards against
                  oversights but also fosters a culture of continuous
                  improvement within healthcare settings. By maintaining a
                  vigilant approach to record examination, healthcare providers
                  can uphold the highest standards of care delivery while
                  minimizing the risk of adverse outcomes.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span>
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-6 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1400}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe3 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                      style={{ height: "50px" }}
                      src="/assets/images/icons1/health-screening_12193829.png"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-lora font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Proactive Health Assessment
                </Link>
                <p className="font-outfit font-16 weight-500 color-p10 lineh-26 margin-b24 ts">
                  Enciphercare Apperception offers an analytics solution
                  tailored to health plans and providers, uncovering crucial
                  patient health insights. Our technology assesses program
                  performance while revealing actionable data. Enciphercare
                  Pre-arrival streamlines workflows by providing a holistic view
                  of a patient's medical record, pinpointing risk-adjustable
                  health conditions. These insights seamlessly integrate into
                  clinical workflows before patient encounters. Enciphercare
                  Post-arrival, integrated with EHR systems, enhances concurrent
                  workflows by identifying high-confidence diagnoses for
                  acceptance, ensuring comprehensive diagnosis capture and
                  accurate documentation before claims submission.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span>
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link>
              </div>
            </div> */}
            {/* <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1600}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe3 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                      src="/assets/images/icons/group11.svg"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-lora font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Insure Visionary
                </Link>
                <p className="font-outfit font-16 weight-500 color-p10 lineh-26 margin-b24 ts">
                  We help you make informed choices that align with your unique
                  needs and goals, Whether you're looking for advice.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span className="ts">
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-duration={1800}
              data-aos-easing="linear"
            >
              <div className="service10-boxarea text-center">
                <div className="welcome-ellipsbox ts">
                  <img
                    src="/assets/images/elementor/elementor64.png"
                    alt=""
                    className="keyframe3 ts"
                  />
                  <div className="elips-icon6 ts">
                    <img
                      src="/assets/images/icons/group12.svg"
                      alt=""
                      className="ts"
                    />
                  </div>
                </div>
                <Link
                  href="/servicemiddle"
                  className="font-lora font-24 weight-600 colorhp3 d-inline-block margin-b ts"
                >
                  Insure Visionary
                </Link>
                <p className="font-outfit font-16 weight-500 color-p10 lineh-26 margin-b24 ts">
                  We help you make informed choices that align with your unique
                  needs and goals, Whether you're looking for advice.
                </p>
                <Link
                  href="/servicemiddle"
                  className="font-16 font-outfit weight-700 colorhp3 lineh-16 ts"
                >
                  Learn More
                  <span className="ts">
                    <img
                      src="/assets/images/icons/arrowben2.svg"
                      alt=""
                      className="ts"
                    />
                  </span>
                </Link>
              </div>
            </div> */}
          </div>
        </div>
        <img
          src="/assets/images/icons2/line1(1).png"
          alt=""
          className="elementors63"
        />
        
      </div>
      <ScheduleEvents open={isModalOpen} setOpen={setIsModalOpen} />
      <ScheduleEventsMobile open={isModalOpenMobile} setOpen={setIsModalOpenMobile} />

    </>
  );
}
