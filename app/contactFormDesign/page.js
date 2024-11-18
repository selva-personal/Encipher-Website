"use client";
import { useEffect, useState } from "react";
import { Button, Carousel, Form, Input, Select } from "antd";
import { sendMessagePost } from "../ApiService/apiservice";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import { usePathname } from "next/navigation";
import TextArea from "antd/es/input/TextArea";
import DOMPurify from "dompurify";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./contactStyle.css";
const Layout = dynamic(() => import("@/components/layout/Layout"), {
  ssr: false,
});

const OPTIONS = [
  "Cogent AI",
  "Sedate AI",
  "RAF Totalizer",
  "Code Root",
  "Conrad AI",
];
const contentStyle = {
  height: "160px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};

export default function ContactFormDesign() {
  const pathname = usePathname();
  const [phone, setPhone] = useState("");

  const handleChange = (value) => {
    setPhone(value);
  };

  const validPaths = [
    "/cogentai",
    "/sedateai",
    "/raf-totalizer",
    "/coderoot",
    "/conradai",
  ];

  const [form] = Form.useForm();
  const sanitizeInput = (input) => {
    const clean = DOMPurify.sanitize(input);
    if (clean !== input) {
      return Promise.reject(new Error("Input cannot contain HTML tags."));
    }
    return Promise.resolve();
  };

  const handleSubmit = async (values) => {
    console.log("values", values);
    try {
      const response = await sendMessagePost(values);
      form.resetFields();
    } catch (error) {
      console.error("Error submitting the form: ", error);
    }
  };
  const onFinish = (values) => {
    console.log("Form values:", values);
    handleSubmit(values);
  };
  return (
    <>
      <div id="form_details" className="contact2-section-area section-padding5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12" style={{ marginBottom: "90px" }}>
              <div className="contact2-all-contact contact2inner">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <div className="contact2-maincontact">
                      <h2 className="font-24 font-lora lineh-24 color-29 weight-600 margin-b">
                        Send Us A Message
                      </h2>
                      <p className="font-16 font-ks lineh-26 weight-500 color-30 margin-b24">
                        Our response time is within 30 minutes during business
                        hours
                      </p>
                      <Form
                        form={form}
                        onFinish={onFinish}
                        className="contact-form-area"
                      >
                        <div
                          className="row"
                          style={{
                            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                            padding: "20px",
                            borderRadius: "20px",
                          }}
                        >
                          <div className="col-lg-6">
                            <div className="first-input">
                              <label style={{ marginBottom: "10px" }}>
                                First Name
                                <span style={{ color: "red" }}>*</span>
                              </label>
                              <Form.Item
                                name="first_name"
                                rules={[
                                  {
                                    required: true,
                                    message: "Please input your first name!",
                                  },
                                  {
                                    pattern: /^[a-zA-Z\s]+$/,
                                    message:
                                      "First name cannot contain special characters, numbers, or punctuation!",
                                  },
                                ]}
                              >
                                <Input
                                  placeholder="First Name"
                                  suffix={
                                    <FontAwesomeIcon
                                      icon={faUser}
                                      style={{
                                        color: "#1a237e",
                                      }}
                                    />
                                  }
                                />
                              </Form.Item>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="first-input">
                              <label style={{ marginBottom: "11px" }}>
                                Last Name{" "}
                                <span style={{ color: "red" }}>*</span>{" "}
                              </label>
                              <Form.Item
                                name="last_name"
                                rules={[
                                  {
                                    required: true,
                                    message: "Please input your last name!",
                                  },
                                  {
                                    pattern: /^[a-zA-Z\s]+$/,
                                    message:
                                      "Last name cannot contain special characters, numbers, or punctuation!",
                                  },
                                ]}
                              >
                                <Input
                                  placeholder="Last Name"
                                  suffix={
                                    <FontAwesomeIcon
                                      icon={faUser}
                                      style={{
                                        color: "#1a237e",
                                      }}
                                    />
                                  }
                                />
                              </Form.Item>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="first-input">
                              <label style={{ marginBottom: "10px" }}>
                                Phone{" "}
                              </label>
                              <Form.Item
                                name="phone_number"
                                rules={[
                                  {
                                    required: false,
                                    message: "Please input your phone number!",
                                  },
                                  // {
                                  //   pattern: /^[0-9]{10}$/,
                                  //   message:
                                  //     "Phone number must be exactly 10 digits!",
                                  // },
                                ]}
                              >
                                {/* <Input
                                  type="tel"
                                  placeholder="Phone Number"
                                  maxLength={10}
                                  suffix={
                                    <FontAwesomeIcon
                                      icon={faPhone}
                                      style={{
                                        color: "#1a237e",
                                      }}
                                    />
                                  }
                                /> */}
                                <PhoneInput
                                  country={"us"}
                                  value={phone}
                                  onChange={handleChange}
                                  enableSearch={true}
                                  placeholder="Enter your phone number"
                                  containerClass="custom-phone-input"
                                />
                              </Form.Item>
                            </div>
                          </div>

                          <div className="col-lg-6">
                            <div className="first-input">
                              <label style={{ marginBottom: "5px" }}>
                                Email<span style={{ color: "red" }}>*</span>
                              </label>
                              <Form.Item
                                name="email"
                                rules={[
                                  {
                                    required: true,
                                    message: "Please input your email!",
                                  },
                                  {
                                    type: "email",
                                    message: "Please enter a valid email!",
                                  },
                                  {
                                    pattern:
                                      /^[a-z0-9]+@[a-z0-9]+\.[a-z]{2,4}$/,
                                    message:
                                      "Email can only contain lowercase letters, numbers, and @",
                                  },
                                ]}
                                style={{ marginTop: "5px" }}
                              >
                                <Input
                                  type="email"
                                  placeholder="Email Address"
                                  suffix={
                                    <FontAwesomeIcon
                                      icon={faEnvelope}
                                      style={{
                                        color: "#1a237e",
                                      }}
                                    />
                                  }
                                />
                              </Form.Item>
                            </div>
                          </div>

                          {validPaths.includes(pathname) && (
                            <div className="col-lg-12">
                              <label>
                                Select Products
                                <span style={{ color: "red" }}>*</span>
                              </label>
                              <div
                                className="textarea textaredropdown"
                                style={{ marginTop: "8px" }}
                              >
                                <Form.Item
                                  name="products"
                                  rules={[
                                    {
                                      required: true,
                                      message:
                                        "Please select at least one product!",
                                    },
                                  ]}
                                >
                                  <Select
                                    mode="multiple"
                                    maxTagCount={2}
                                    allowClear
                                    placeholder="Select Products"
                                    style={{ width: "100%" }}
                                    options={OPTIONS.map((item) => ({
                                      value: item,
                                      label: item,
                                    }))}
                                  />
                                </Form.Item>
                              </div>
                            </div>
                          )}

                          <div className="col-lg-12">
                            <label style={{ marginBottom: "5px" }}>
                              Message
                            </label>
                            <Form.Item
                              name="message"
                              rules={[
                                // {
                                //   required: true,
                                //   message: "Please input your message!",
                                // },

                                {
                                  pattern: /^[a-zA-Z0-9 .]*$/,
                                  message:
                                    "Message can only contain letters, numbers, spaces, and periods.",
                                },
                                {
                                  validator: (_, value) => sanitizeInput(value),
                                },
                              ]}
                            >
                              <Input.TextArea placeholder="Message" rows={4}  autoSize={{ minRows: 4, maxRows: 5 }} />
                            </Form.Item>
                          </div>
                          {/* <FontAwesomeIcon
                                icon={faMessage}
                                style={{
                                  position: "absolute",
                                  right: "10px",
                                  top: "50%",
                                  transform: "translateY(-50%)",
                                  color: "#1a237e",
                                }}
                              /> */}
                          <div className="col-lg-12">
                            <Form.Item>
                              <div
                                className="theme-btn4  d-inline-block margn-left sidehover"
                                data-aos="fade-up"
                                data-aos-duration={800}
                              >
                                <button
                                  type="primary"
                                  htmlType="submit"
                                  className="theme-btn5 font-outfit font-14 weight-700 contact-submit-btn"
                                  style={{
                                    background:
                                      "linear-gradient(90deg, rgba(28,8,139,254) 0%, rgba(0,94,224,238) 100%)",
                                    marginRight: "10px",
                                  }}
                                >
                                  Submit
                                </button>
                              </div>
                            </Form.Item>
                          </div>
                        </div>
                      </Form>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div
                      className="contact-padding"
                      style={{ marginTop: "97px" }}
                    >
                      <div className="contact2-auhtor-section contacrtblogbg">
                        <div className="clock-area">
                          <img
                            src="assets/images/icons/clock1.svg"
                            alt="noImage"
                          />
                        </div>

                        <div className="contact-location">
                          <h2 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                            Contact us
                          </h2>
                          <p>USA Address</p>
                          <p className="font-ks font-16 lineh-26 color-30 weight-500 margin-b20 ">
                            1007 N Orange St. 4th Floor Ste. 1382 Wilmington,
                            <br /> New Castle, DE- 19801
                          </p>
                          <p>India Address</p>
                          <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                            No 11, Ground Floor, Tek Tower, OMR, Thoraipakkam,
                            <br />
                            Chennai, TN- 600097
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="contact-padding margin-t">
                      <div className="contact2-auhtor-section contacblogbg contacrtblogbg">
                        <div className="clock-area">
                          <img
                            src="assets/images/icons/phone4.svg"
                            alt="noImage"
                          />
                        </div>
                        <div className="contact-location">
                          <h2 className="font-20 font-lora lineh-24 color weight-600 margin-b">
                            Call or text
                          </h2>
                          <p className="font-ks font-16 lineh-26 color weight-400 ">
                            <p className="color">+1 (302) 353-1211</p>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="contact-padding margin-t ">
                      <div className="contact2-auhtor-section contacrtblogbg">
                        <div className="clock-area">
                          <img
                            src="assets/images/icons/email3.svg"
                            alt="noImage"
                          />
                        </div>
                        <div className="contact-location">
                          <h2 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">
                            Email us today
                          </h2>
                          <p className="font-ks font-16 lineh-26 color-30 weight-400 ">
                            <p className="color-17">
                              contact@encipherhealth.com
                            </p>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
