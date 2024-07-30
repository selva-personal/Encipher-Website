import Link from "next/link";

export default function ServicePage() {
  return (
    <div className="service2-section-areas section-padding8">
      <img
        src="/assets/images/elementor/elementor9.png"
        alt="noImage"
        className="elementoe5"
      />
      <div className="container">
        <div className="row">
          <div
            className="col-lg-12"
            data-aos="fade-down"
            data-aos-duration={800}
          >
            <div className="service-haeder-text text-center margin-b60">
              <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20">
                Healthcare Optimization Services
              </h1>
              <h1 className="font-outfit font-16 weight-400 lineh-26 colorhp12 margin-b20">
                Improving healthcare processes involves transitioning from
                retrospective to prospective reviews, RADV audits, specialty
                surgical services, remote patient monitoring, and revenue cycle
                management
              </h1>
            </div>
          </div>
        </div>
        <div className="row">
          <div
            className="col-lg-6 col-md-6"
            data-aos="fade-down"
            data-aos-duration={1000}
          >
            <div className="service-after-before">
              <div className="service2-icon">
                <img
                  src="/assets/images/services/RiskAdjustment-coding-icon.png"
                  width={40}
                  height={40}
                  alt="noImage"
                />
              </div>

              <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                Risk Adjustment Coding
              </h1>

              <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                Encipher Health provides vital Risk Adjustment Coding and RADV
                Audit services, ensuring accurate documentation, revenue
                optimization, and compliance.
              </p>
              <Link
                href="/risk-adjustment-coding"
                className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
              >
                Learn More{" "}
                <span>
                  <i className="fa-solid fa-arrow-right-long" />
                </span>
              </Link>
            </div>
          </div>
          <div
            className="col-lg-6 col-md-6"
            data-aos="fade-down"
            data-aos-duration={1200}
          >
            <div className="service-after-before">
              <div className="service2-icon">
                <img
                  src="/assets/images/services/multispeciality-coding-icon.png"
                  width={40}
                  height={40}
                  alt="noImage"
                />
              </div>

              <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                Multi-Specialty Coding
              </h1>

              <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                Encipher Health ensures accurate medical code allocation across
                specialties like E/M and General Surgery, ensuring compliance.
              </p>
              <Link
                href="/multi-specialty-coding"
                className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
              >
                Learn More{" "}
                <span>
                  <i className="fa-solid fa-arrow-right-long" />
                </span>
              </Link>
            </div>
          </div>
          <div
            className="col-lg-6 col-md-6"
            data-aos="fade-down"
            data-aos-duration={1400}
          >
            <div className="service-after-before">
              <div className="service2-icon">
                <img
                  src="/assets/images/services/Valueaddedservices-icon.png"
                  width={40}
                  height={40}
                  alt="noImage"
                />
              </div>

              <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                Value Added Services
              </h1>

              <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                Encipher Health employs Predictive Risk Analysis, RPM
                technology, and CCM to improve healthcare outcomes effectively.
              </p>
              <Link
                href="/value-added-services"
                className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
              >
                Learn More{" "}
                <span>
                  <i className="fa-solid fa-arrow-right-long" />
                </span>
              </Link>
            </div>
          </div>
          <div
            className="col-lg-6 col-md-6"
            data-aos="fade-up"
            data-aos-duration={1200}
            data-aos-easing="linear"
          >
            <div className="service-after-before">
              <div className="service2-icon">
                <img
                  src="/assets/images/services/Revenuecyclemanagement-icon.png"
                  width={40}
                  height={40}
                  alt="noImage"
                />
              </div>

              <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">
                Revenue Cycle Management
              </h1>

              <p className="font-outfit font-16 lineh-26 weight-400 color-15">
                Encipher Health enhances financial performance through
                Predictive Risk Analysis, CDI implementation, and denial
                management services.
              </p>
              <Link
                href="/revenue-cycle-management"
                className="font-16 font-outfit weight-700 color-17 lineh-26  margin-t32 d-inline-block learn-more"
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
      <img
        src="/assets/images/elementor/elementor8.png"
        alt="noImage"
        className="elementor-7 aniamtion-key-2"
      />
    </div>
  );
}
