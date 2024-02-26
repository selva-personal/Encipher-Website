"@use-client";
import Link from "next/link";
import Cta3 from "./Cta3";
import { useEffect, useState } from "react";
import ScheduleEvents from "@/app/scheduleEvents/page";
import ScheduleEventsMobile from "@/app/scheduleEventMobile/page";
import animationData from "@/util/112581-about-us.json";
import animationData1 from "@/util/Animation.json";
import { useLottie } from "lottie-react";

// const options = {
//   animationData: animationData,
//   loop: true
// };
// const options1 = {
//   animationData: animationData1,
//   loop: true
// };
export default function Testing() {
  const { View: View } = useLottie({
    animationData: animationData,
    loop: true,
  });

  return (
    <>
      <div className="about7-section-area section-padding5 margin-b40 margin-t30">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6"
              data-aos="fade-left"
              data-aos-duration={1400}
            >
              <div className="about-7textarea">
                <span className="about-span font-ks font-40 lineh-16 weight-600 color-ks1" style={{padding:"17px 345px 17px 2px"}}>
                  Challenges
                </span>
                <h1
                  className="font-lora font-20 lineh-17 weight-500 color-h7 margin-b20"
                  data-aos="fade-left"
                  data-aos-duration={1200}
                  style={{color:"black"}}
                >
                  Healthcare Providers Confront the following Operational
                  Challenges
                </h1>
                <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-b24">
                  Healthcare providers confront a myriad of challenges, from
                  ensuring patient safety and managing complex medical
                  conditions to navigating regulatory requirements,
                  technological advancements, and financial constraints in their
                  practice.
                </p>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span>
                          <i className="fa-solid fa-check" style={{color:"white"}} />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Navigating Accuracy
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i className="fa-solid fa-check" style={{color:"white"}}/>
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Financial Integrity
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="uncommonlist">
                      <div className="listarea1">
                        <span>
                          <i className="fa-solid fa-check" style={{color:"white"}} />
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Adhering to Compliance
                        </p>
                      </div>
                      <div className="listarea2">
                        <span>
                          <i className="fa-solid fa-check" style={{color:"white"}}/>
                        </span>
                        <p className="font-ks font-16 weight-600 color-h7 lineh-16">
                          Enhanced Care Management
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <p className="font-ks font-16 weight-500 color-hp lineh-26 margin-t28">
                  Explain your approach to mediation and arbitration for
                  efficient conflict resolution. Introduce key members of your
                  legal team, including.
                </p> */}
                {/* <div data-aos="fade-up" data-aos-duration={1400}>
                  <Link
                    href="/about"
                    className="font-ks font-16 weight-700 color lineh-16 shedulebtn3 margin-t32"
                  >
                    More About Us
                  </Link>
                </div> */}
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
              <div
                className="card-img-left justify-content-center row-cols-sm-1 "
                data-aos="fade-down-right"
              >
                {View}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
