import React from "react";
import "./styless.css";

const SecondRAF = () => {
  return (
    <section className="customer-review  " style={{ background: "#002147" }}>
      <div className="container">
        <div className="row">
          <div
            className="font-outfit text-center textcolor d-flex justify-content-center align-item-center mb-2 w-100"
            style={{ marginTop: "40px" }}
          >
            <h2 className="fw-medium  font-outfit font-44 weight-600 lineh-52 ">
              Why Choose{" "}
              <span style={{ color: "rgb(255, 57, 81)" }}>RAF Totalizer</span>
            </h2>
          </div>
          <p className="mb-4 text-white d-flex justify-content-center text-center font-ks font-16 lineh-26 weight-500 colorp margin-b24">
            RAF Totalizers empower healthcare providers to assess risks
            accurately, optimize reimbursements, allocate resources effectively,
            and ensure compliance with regulations. This tool is essential for
            enhancing patient care and sustaining financial health in a
            competitive landscape.
          </p>
        </div>
        <div className="row " style={{ paddingBottom: "40px" }}>
          <div className="col-lg-3 col-md-3">
            <div className="review-info-wrap text-center rounded-custom d-flex flex-column h-100 p-lg-4 p-4">
              <div class="process-icon border border-light bg-custom-light rounded-custom p-3 firstCardColor zoomDiv">
                <img
                  src="/assets/images/raf-totalizer/Accurate-Risk-Assessment.png"
                  width="130"
                  alt="facebook"
                  className="img-fluid m-auto icon-img"
                />
              </div>
              <div className="review-info-content mt-2 textcolor font-outfit">
                <h5 className="font-outfit mb-2"> Accurate Risk Assessment</h5>
                <p
                  className="font-outfit font-16 lineh-26 weight-400  ts  hoverbenifit"
                  style={{ fontSize: "16px", marginBottom: "0px" }}
                >
                  {" "}
                  Empowers providers to identify and manage high-risk patients
                  effectively
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-3">
            <div className="review-info-wrap text-center rounded-custom d-flex flex-column h-100 p-lg-4 p-4">
              <div class="process-icon border border-light bg-custom-light rounded-custom p-3 secondCardColor zoomDiv">
                <img
                  src="/assets/images/raf-totalizer/Optimized-Reimbursement.png"
                  width="130"
                  alt="facebook"
                  className="img-fluid m-auto icon-img"
                />
              </div>
              <div className="review-info-content mt-2 textcolor">
                <h5 className="font-outfit mb-2"> Optimized Reimbursement</h5>
                <p
                  className="font-outfit font-16 lineh-26 weight-400  ts"
                  style={{ fontSize: "16px", marginBottom: "0px" }}
                >
                  {" "}
                  Providers maximize reimbursements with precise RAF score
                  calculations
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-3">
            <div className="review-info-wrap text-center rounded-custom d-flex flex-column h-100 p-lg-4 p-4">
              <div class="process-icon border border-light bg-custom-light rounded-custom p-3 thirdCardColor zoomDiv">
                <img
                  src="/assets/images/raf-totalizer/Resource-Allocation.png"
                  width="130"
                  alt="facebook"
                  className="img-fluid m-auto icon-img"
                />
              </div>
              <div className="review-info-content mt-2 textcolor">
                <h5 className="font-outfit mb-2"> Resource Allocation</h5>
                <p
                  className="font-outfit font-16 lineh-26 weight-400  ts"
                  style={{ fontSize: "16px", marginBottom: "0px" }}
                >
                  {" "}
                  Identifies intensive care patients for efficient resource
                  distribution
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-3">
            <div className="review-info-wrap  text-center rounded-custom d-flex flex-column h-100 p-lg-4 p-4">
              <div class="process-icon border border-light bg-custom-light rounded-custom p-3 fourthCardColor zoomDiv">
                <img
                  src="/assets/images/raf-totalizer/Compliance-and-Reporting.png"
                  width="130"
                  alt="facebook"
                  className="img-fluid m-auto icon-img"
                />
              </div>
              <div className="review-info-content mt-2 textcolor">
                <h5 className="font-outfit mb-2">Compliance and Reporting</h5>

                <p
                  className="font-outfit font-16 lineh-26 weight-400  ts"
                  style={{ fontSize: "16px", marginBottom: "0px" }}
                >
                  Ensures CMS compliance through accurate RAF calculations,
                  avoiding penalties
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondRAF;
