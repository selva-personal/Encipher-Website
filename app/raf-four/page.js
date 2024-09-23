import React from "react";
import "./styles.css";
import RafScoreCalculator from "../rafformcalculator/page";

const RAFFourth = () => {
  return (
    <section
      className="work-process   text-white"
      style={{ background: "rgb(0, 33, 71)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-7">
            <div className="section-heading text-center">
              <h2 className=" font-outfit mt-5  mb-3 font-44">Our Work Flow</h2>
              <p className="font-outfit font-18">
                Streamlined workflow for accurate{" "}
                <span className="text-warning">RAF</span> score determination to
                optimize care delivery.{" "}
              </p>
            </div>
          </div>
        </div>
        <div className="row d-flex align-item-center pb-3 ">
          <div className="col-md-6 col-lg-3">
            <div className="process-card text-center px-4 py-lg-1 py-4 rounded-custom shadow-hover mb-2 mb-lg-0">
              <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
                <span className="h2 mb-0 text-primary fw-bold">1</span>
              </div>
              <h3 className="h5 font-outfit mb-3">Select Model and Gender</h3>
              <p className="mb-0 font-outfit">
                Choose the appropriate risk model, version and specify the
                patient’s gender for accurate assessment.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="process-card text-center px-4 py-lg-1 py-3 rounded-custom shadow-hover mb-2 mb-lg-0">
              <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
                <span className="h2 mb-0 text-primary fw-bold">2</span>
              </div>
              <h3 className="h5 font-outfit mb-3"> Input Patient Age</h3>
              <p className="mb-0 font-outfit">
                Enter the patient's age to ensure the risk calculation is
                age-appropriate and precise.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="process-card text-center px-4 py-lg-1 py-4 rounded-custom shadow-hover mb-2 mb-lg-0 mb-md-0">
              <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
                <span className="h2 mb-0 text-primary fw-bold">3</span>
              </div>
              <h3 className="h5 font-outfit mb-3">Enter Diagnosis Codes</h3>
              <p className="mb-0 font-outfit">
                Provide the relevant diagnosis code to categorize the patient’s
                conditions accurately for risk adjustment.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="process-card text-center px-4 py-lg-1 py-4 rounded-custom shadow-hover mb-0 mb-lg-0 mb-md-0">
              <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
                <span className="h2 mb-0 text-primary fw-bold">4</span>
              </div>
              <h3 className="h5 font-outfit mb-3">
                Calculate Accurate RAF Score
              </h3>
              <p className="mb-0 font-outfit">
                Obtain the RAF score to evaluate the patient’s risk level and
                optimize healthcare revenue effectively.
              </p>
            </div>
          </div>
        </div>
        <RafScoreCalculator />
      </div>
    </section>
  );
};

export default RAFFourth;
