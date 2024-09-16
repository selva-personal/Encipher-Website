"use client";
import React, { useState } from "react";
import Image from "next/image";
import SectionTitle from "../section-tittle/page";
import "./styles.css";
import {
  LeftCircleOutlined,
  LeftOutlined,
  RightCircleOutlined,
  RightOutlined,
} from "@ant-design/icons";

const FeatureImgTwo = () => {
  const [showFirstList, setShowFirstList] = useState(true);
  const handleLeftClick = () => {
    setShowFirstList(true);
  };

  const handleRightClick = () => {
    setShowFirstList(false);
  };
  return (
    <>
      <section
        className="feature-section two-bg-dark-light "
        style={{ padding: "120px 0" }}
      >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-6 col-md-6">
              <div className="image-wrap mb-5 mb-md-0 mb-lg-0 mb-xl-0">
                <Image
                  width={120}
                  height={100}
                  layout="responsive"
                  src="/assets/images/code-root/dashboard-img.png"
                  alt="feature img"
                  className="img-fluid shadow rounded-custom"
                />
              </div>
            </div>
            <div className="col-lg-5 col-md-6">
              <div className="feature-content-wrap">
                <SectionTitle
                  subtitle="Advanced Features"
                  title="Actionable Sale Reports to Grow your Business"
                  description="     Intrinsicly network transparent services whereas B2C ROI.
                  Globally create installed base quality vectors after
                  innovative."
                  leftAlign
                />
                <div className="d-flex justify-content-end">
                  {/* <div>
                    <LeftCircleOutlined />
                  </div> */}
                  <div
                    className=" bg-danger borderradius-rounded  me-4"
                    onClick={handleLeftClick}
                  >
                    <i className="fas text-white p-2">
                      <LeftOutlined />
                    </i>
                  </div>
                  <div
                    className=" bg-danger borderradius-rounded  me-4"
                    onClick={handleRightClick}
                  >
                    <i className="fas text-white p-2">
                      <RightOutlined />
                    </i>
                  </div>
                </div>
                {showFirstList ? (
                  <ul className="list-unstyled mt-3">
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box bg-primary rounded me-4">
                        <i className="fas fa-bezier-curve text-white p-3"></i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Pixel Perfect Design one</h3>
                        <p>
                          Progressively foster enterprise-wide systems whereas
                          equity invested web-readiness harness installed.
                        </p>
                      </div>
                    </li>
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box bg-danger rounded me-4">
                        <i className="fas fa-fingerprint text-white p-3"></i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Unique &amp; Minimal Design one</h3>
                        <p>
                          Dramatically administrate progressive metrics without
                          error-free globally simplify standardized.
                        </p>
                      </div>
                    </li>
                  </ul>
                ) : (
                  <ul className="list-unstyled mt-3">
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box bg-primary rounded me-4">
                        <i className="fas fa-bezier-curve text-white p-3"></i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Pixel Perfect Design two</h3>
                        <p>
                          Progressively foster enterprise-wide systems whereas
                          equity invested web-readiness harness installed.
                        </p>
                      </div>
                    </li>
                    <li className="d-flex align-items-start mb-4">
                      <div className="icon-box bg-danger rounded me-4">
                        <i className="fas fa-fingerprint text-white p-3"></i>
                      </div>
                      <div className="icon-content">
                        <h3 className="h5">Unique &amp; Minimal Design two</h3>
                        <p>
                          Dramatically administrate progressive metrics without
                          error-free globally simplify standardized.
                        </p>
                      </div>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeatureImgTwo;
