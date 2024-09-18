import React from "react";
import "./styles.css";

export default function WorkProcessFive() {
  return (
    <section
      className="ptb-60"
      style={{
        background:
          "url('/assets/images/conrodAI/payment-step.jpg')no-repeat center center / cover",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="text-center mb-5">
              <h2 className="text-white mb-3">Why Choose Conrad AI</h2>
              <p className="text-white">
                Transform your radiology practice with Conrad AI, which
                leverages machine learning and analytics. Enhance workflow
                efficiency, improve diagnostic accuracy, alleviate radiologist
                burnout, and continuously monitor performance for unparalleled
                patient care and operational excellence.
              </p>
            </div>
          </div>
        </div>
        <div className="row mb--150">
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="single-payment-step p-4 mb-4 mb-lg-0">
              <img src="/assets/images/conrodAI/pi-1.png" alt="icon" />
              <h6 className="mt-3">Optimize Workflow Efficienct</h6>
              <p className="mb-0">
                Effortlessly streamline radiology and accelerate diagnostics
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="single-payment-step p-4 mb-4 mb-lg-0">
              <img src="/assets/images/conrodAI/pi-1.png" alt="icon" />
              <h6 className="mt-3">Enhance Diagnostic Accuracy</h6>
              <p className="mb-0">
                Enhance diagnostic precision with advanced AI algorithms
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="single-payment-step p-4 mb-4 mb-lg-0">
              <img src="/assets/images/conrodAI/pi-1.png" alt="icon" />
              <h6 className="mt-3">Reduce Radiologist Burnout</h6>
              <p className="mb-0">
                Reduces radiologist workload and prevents burnout
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="single-payment-step p-4 mb-4 mb-lg-0">
              <img src="/assets/images/conrodAI/pi-1.png" alt="icon" />
              <h6 className="mt-3">Comprehensive Performance Monitoring</h6>
              <p className="mb-0">
                Continuously monitor for quality care and operational excellence
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
