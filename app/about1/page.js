import CounterUp from "@/components/elements/CounterUp";
import Layout from "@/components/layout/Layout";
import Team3 from "@/components/sections/Team3";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Privacy Policy">
        <div className="about2-section-area section-padding5">
          <div className="container">
            <div className="column align-items-center">
              <div
                className="col-lg-12"
                data-aos="fade-center"
                data-aos-duration={800}
              >
                <div
                  className="about-2-textarea"
                  style={{ textAlign: "start" }}
                >
                  <p className="font-outfit font-16 color-17 ">
                    In order to ensure transparency and give you more control
                    over your personal information, this privacy policy
                    (“Privacy Policy”) governs how we, Encipher Health Inc.
                    (together, “Encipher Health” “we”, “our” or “us”) use,
                    collect and store personal data we collect or receive from
                    or about you (“you”) such as in the following use cases:
                  </p>
                  <ul
                    className="font-outfit font-16  color-17 "
                    style={{ marginLeft: "30px" }}
                  >
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you browse or visit our website,
                      https://www.encipherhealth.com/ (“Website”); When you make
                      use of, or interact with, our Website
                      <ol>
                        <li
                          className="font-outfit font-16  color-17 "
                          style={{ listStyleType: "decimal" }}
                        >
                          When you purchase (or otherwise obtain permission to
                          use and/or access) our products and/or services
                        </li>
                        <li
                          className="font-outfit font-16  color-17 "
                          style={{ listStyleType: "decimal" }}
                        >
                          When you subscribe to our distribution list(s) /
                          newsletter(s) / blog(s){" "}
                        </li>
                        <li
                          className="font-outfit font-16  color-17 "
                          style={{ listStyleType: "decimal" }}
                        >
                          When we process your job application
                        </li>
                        <li
                          className="font-outfit font-16  color-17 "
                          style={{ listStyleType: "decimal" }}
                        >
                          When you contact us (e.g. customer support, need help,
                          submit a request)
                        </li>
                      </ol>
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you purchase (or otherwise obtain permission to use
                      and/or access) our products and/or services
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you subscribe to our distribution list(s) /
                      newsletter(s) / blog(s)
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When we process your job application
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      {" "}
                      When you contact us (e.g. customer support, need help,
                      submit a request)
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you attend a marketing event and provide us with your
                      personal data
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you exchange business cards with us
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When we acquire your personal data from third-party
                      sources (such as lead-generation companies){" "}
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When we use the personal data of the end-users of our
                      customers (e.g. contact details of patients of medical
                      institutions and medical practitioners)
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When we use the personal data of our customers (e.g.
                      contact details of medical institutions and medical
                      practitioners)
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When we use the personal data of our service providers
                      (e.g. contact details)
                    </li>
                    <li
                      className="font-outfit font-16  color-17 "
                      style={{ listStyleType: "disc" }}
                    >
                      When you interact with us on our social media profiles
                      (e.g., Facebook, Instagram, Twitter, LinkedIn)
                    </li>
                  </ul>
                  <p className="font-outfit font-16  color-17 ">
                    We greatly respect your privacy, which is why we make every
                    effort to provide a platform that would live up to the
                    highest of user privacy standards. Please read this Privacy
                    Policy carefully, so you can fully understand our practices
                    in relation to personal data. “personal data” or “personal
                    information” means any information that can be used, alone
                    or together with other data, to uniquely identify any living
                    human being. Important note: Nothing in this Privacy Policy
                    is intended to limit in any way your statutory right,
                    including your rights to a remedy or means of enforcement.
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    Table of contents:
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    1. What information we collect, why we collect it, and how
                    it is used
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    2. How we protect and retain your personal data
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    3. How we share your personal data
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    4. Storage of personal data
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    5. Your privacy rights
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    6. Children’s Privacy
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    7. Interaction with third party products
                  </p>
                  <p className="font-outfit font-16  color-17 ">8. Log files</p>
                  <p className="font-outfit font-16  color-17 ">
                    9. Analytic tools
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    10. California privacy rights
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    11. Our California do not track notice
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    12. Specific provisions applicable under California privacy
                    law
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    13. Contact us
                  </p>
                  <p className="font-outfit font-16  color-17 margin-b20">
                    This Privacy Policy can be updated from time to time and,
                    therefore, we ask you to check back periodically for the
                    latest version of this Privacy Policy. If we implement
                    significant changes to the use of your personal data in a
                    manner different from that stated at the time of collection,
                    we will provide the appropriate notice by our discretion
                    through the services, email, or other communication.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    {" "}
                    1. WHAT INFORMATION WE COLLECT, WHY WE COLLECT IT, AND HOW
                    IT IS USED
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20">
                    For the full list of what information we collect, the
                    reasons we collect it, and how it is used, please see our
                    Privacy Information Chart. Finally, please note that some of
                    the above-mentioned personal data will be used for
                    detecting, taking steps to prevent, and prosecution of fraud
                    or other illegal activity, to identify and repair errors, to
                    conduct audits, and for security purposes. Personal Data may
                    also be used to comply with applicable laws, with
                    investigations performed by the relevant authorities, law
                    enforcement purposes, and/or to exercise or defend legal
                    claims. In certain cases, we may or will anonymize or
                    de-identify your personal data. “Anonymous Information”
                    means information which does not enable identification of an
                    individual user, such as aggregated information about the
                    use of our services. We may use Anonymous Information and/or
                    disclose it to third parties without restrictions (for
                    example, in order to improve our services and enhance your
                    experience with them).
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    {" "}
                    2. HOW WE PROTECT AND RETAIN YOUR INFORMATION
                  </h4>
                  <p className="font-outfit font-16  color-17 ">
                    2.1. Security. We have implemented appropriate technical,
                    organizational and security measures designed to reduce the
                    risk of accidental destruction or loss, or the unauthorized
                    disclosure or access to such information appropriate to the
                    nature of the information concerned. However, please note
                    that we cannot guarantee that the information will not be
                    exposed as a result of unauthorized penetration to our
                    servers. As the security of information depends in part on
                    the security of the computer, device or network you use to
                    communicate with us and the security you use to protect your
                    user IDs and passwords, please make sure to take appropriate
                    measures to protect this information.
                  </p>
                  <p className="font-outfit font-16  color-17 margin-b20">
                    2.2. Retention of Personal Data. Your personal data will be
                    stored until we no longer need the information and
                    proactively delete it, or you send a valid deletion request.
                    We reserve the right to retain any personal data, end user
                    personal data we process on behalf of our customers and
                    other service-related data for such time as we are providing
                    services to the customer to which the information relates
                    and for a reasonable time thereafter and to use information
                    as necessary to comply with our legal obligations, resolve
                    disputes, and enforce our agreements. In addition to the
                    retention mentioned above, in some circumstances we may
                    store your personal data for longer periods of time, for
                    example (i) where we are required to do so in accordance
                    with legal, regulatory, tax or accounting requirements, or
                    (ii) for us to have an accurate record of your dealings with
                    us in the event of any complaints or challenges, or (iii) if
                    we reasonably believe there is a prospect of litigation
                    relating to your personal data or dealings. We have an
                    internal data retention policy to ensure that we do not
                    retain your personal data perpetually.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    3. HOW WE SHARE YOUR PERSONAL DATA
                  </h4>
                  <p className="font-outfit font-16  color-17 ">
                    In addition to the recipients described above, we may share
                    your personal data as follows:
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    3.1. To the extent necessary, with regulators, courts or
                    competent authorities, to comply with applicable laws,
                    regulations and rules (including, without limitation,
                    federal, state or local laws), and requests of law
                    enforcement, regulatory and other governmental agencies or
                    if required to do so by court order;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    3.2. If, in the future, we sell or transfer, or we consider
                    selling or transferring, some or all of our business, shares
                    or assets to a third party, we will disclose your personal
                    data to such third party (whether actual or potential) in
                    connection with the foregoing events;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    3.3. In the event that we are acquired by, or merged with, a
                    third party entity, or in the event of bankruptcy or a
                    comparable event, we reserve the right to transfer, disclose
                    or assign your personal data in connection with the
                    foregoing events; and/or
                  </p>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    3.4. Where you have provided your consent to us sharing or
                    transferring your personal data (e.g., where you provide us
                    with marketing consents or opt-in to optional additional
                    services or functionality).
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    4. STORAGE OF PERSONAL DATA
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    Storage: AWS – North Virginia – US
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    5. YOUR PRIVACY RIGHTS.
                  </h4>
                  <p className="font-outfit font-16  color-17 ">
                    5.1. Rights: You may have certain rights under applicable
                    privacy laws, such as accessing or correcting Personal
                    Information. To the extent such privacy laws apply to you,
                    we will respect your rights and comply with such laws.
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    5.2. The following rights (which may be subject to certain
                    exemptions or derogations) may apply to certain individuals
                    (some of which only apply to individuals protected by the
                    CCPA, to the extent applicable):
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    You have the right to know what personal information is
                    being collected about you;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    You have the right to request the erasure/deletion of your
                    personal data (e.g. from our records and the records of our
                    service providers). Please note that there may be
                    circumstances in which we are required to retain your
                    personal data, for example for the establishment, exercise
                    or defense of legal claims;
                  </p>{" "}
                  margin-b20
                  <p className="font-outfit font-16  color-17 ">
                    You have the right to know whether your personal information
                    is sold or disclosed and to whom;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    Restriction of, or object to, processing of your Personal
                    Information, including the right to opt in or opt out of
                    sale of your Personal Information to third parties, if
                    applicable, where such requests are permitted by law;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    You have the right to equal service and price, even if you
                    exercise your privacy rights;
                  </p>
                  <p className="font-outfit font-16  color-17 ">
                    You have a right to lodge a complaint with your local data
                    protection supervisory authority (i.e., your place of
                    habitual residence, place or work or place of alleged
                    infringement) at any time or before the relevant
                    institutions in your place of residence (e.g. the Attorney
                    General in your State). We ask that you please attempt to
                    resolve any issues with us before you contact your local
                    supervisory authority and/or relevant institution.
                  </p>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    5.3. You can exercise your rights by contacting us at
                    contact@encipherhealth.com. Subject to legal and other
                    permissible considerations, we will make every reasonable
                    effort to honor your request promptly in accordance with
                    applicable law or inform you if we require further
                    information in order to fulfil your request. When processing
                    your request, we may ask you for additional information to
                    confirm or verify your identity and for security purposes,
                    before processing and/or honoring your requests. We reserve
                    the right to charge a fee where permitted by law, for
                    instance if your request is manifestly unfounded or
                    excessive. In the event that your request would adversely
                    affect the rights and freedoms of others (for example, would
                    impact the duty of confidentiality we owe to others) or if
                    we are legally entitled to deal with your request in a
                    different way than initial requested, we will address your
                    request to the maximum extent possible, all in accordance
                    with applicable law.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    6. USE BY CHILDREN
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    We do not offer our products or services for use by children
                    and, therefore, we do not knowingly collect personal data
                    from, and/or about children under the age of eighteen (18).
                    If you are under the age of eighteen (18), do not provide
                    any personal data to us without involvement of a parent or a
                    guardian. In the event that we become aware that you provide
                    personal data in violation of applicable privacy laws, we
                    reserve the right to delete it. If you believe that we might
                    have any such information, please contact us at
                    contact@encipherhealth.com.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    7. INTERACTION WITH THIRD PARTY PRODUCTS
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    We enable you to interact with third party websites, mobile
                    software applications and products or services that are not
                    owned or controlled by us (each a “Third Party Service”). We
                    are not responsible for the privacy practices or the content
                    of such Third Party Services. Please be aware that Third
                    Party Services can collect personal data from you.
                    Accordingly, we encourage you to read the terms and
                    conditions and privacy policies of each Third Party Service.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    8. LOG FILES
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    We use log files. The information inside the log files
                    includes internet protocol (IP) addresses, type of browser,
                    Internet Service Provider (ISP), date/time stamp,
                    referring/exit pages, clicked pages and any other
                    information your browser may send to us. We use such
                    information to analyze trends, administer the Website, track
                    users’ movement around the Website, and gather demographic
                    information.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">
                    9. ANALYTIC TOOLS
                  </h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">
                    Google Analytics. Our Website uses a tool called “Google
                    Analytics” to collect information about our users. Google
                    Analytics collects information like the user's time on the
                    website, what pages they visit when they do so, and what
                    other websites they used prior to coming to this Website. We
                    use the information we get from Google Analytics to maintain
                    and improve the Website and our products. Google’s ability
                    to use and share information collected by Google Analytics
                    about your visits to this Website is restricted by the
                    Google Analytics Terms of Service, available at
                    https://marketingplatform.google.com/about/analytics/terms/us/,
                    and the Google Privacy Policy, available at
                    http://www.google.com/policies/privacy/. You may learn more
                    about how Google collects and processes data specifically in
                    connection with Google Analytics at
                    http://www.google.com/policies/privacy/partners/. You may
                    prevent your data from being used by Google Analytics by
                    downloading and installing the Google Analytics Opt-out
                    Browser Add-on, available at
                    https://tools.google.com/dlpage/gaoptout/. Hotjar. We use
                    Hotjar in order to better understand our users’ needs and to
                    optimize this service and experience. Hotjar is a technology
                    service that helps us better understand our users’
                    experience (e.g. how much time they spend on which pages,
                    which links they choose to click, what users do and don’t
                    like, etc.) and this enables us to build and maintain our
                    service with user feedback. Hotjar uses cookies and other
                    technologies to collect data on our users’ behavior and
                    their devices. This includes a device's IP address
                    (processed during your session and stored in a de-identified
                    form), device screen size, device type (unique device
                    identifiers), browser information, geographic location
                    (country only), and the preferred language used to display
                    our website. Hotjar stores this information on our behalf in
                    a pseudonymized user profile. Hotjar is contractually
                    forbidden to sell any of the data collected on our behalf.
                    For further details, please see the ‘about Hotjar’ section
                    of Hotjar’s support site.
                  </p>
                  <h4 className="font-outfit font-16  color-17 ">10. CALIFORNIA PRIVACY RIGHTS</h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">California Civil Code Section 1798.83 permits our customers who are California residents to request certain information regarding our disclosure of Personal Information to third parties for their direct marketing purposes. To make such a request, please send an email to contact@encipherhealth.com. Please note that we will respond to one request per customer each year, unless otherwise required by law.</p>
                  <h4 className="font-outfit font-16  color-17 ">11. OUR CALIFORNIA DO NOT TRACK NOTICE</h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">We do not track consumers over time and across third party websites and therefore do not respond to Do Not Track signals. We do not allow third parties to collect personally identifiable information about an individual consumer’s online activities over time and across different websites when a consumer uses the Services.</p>
                  <h4 className="font-outfit font-16  color-17 ">12. CONTACT US</h4>
                  <p className="font-outfit font-16  color-17 margin-b20 ">If you have any questions, concerns or complaints regarding our compliance with this notice and the data protection laws, or if you wish to exercise your rights, we encourage you to first contact us at contact@encipherhealth.com.
</p>
                  <h4 className="font-outfit font-16  color-17 "></h4>
                  <p className="font-outfit font-16  color-17 margin-b20 "></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
