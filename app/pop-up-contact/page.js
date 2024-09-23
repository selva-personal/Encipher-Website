"use client";
import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import { Form, Input, Button, Select } from "antd";
import "./styles.css";
import TextArea from "antd/es/input/TextArea";
import { sendMessagePost } from "../ApiService/apiservice";
import { ArrowRightOutlined } from "@ant-design/icons";

const CtaSubscribe = ({
  rafBackGround,
  codeRootBacground,
  defaultValueCodeRoot,
  defaultValueRAF,
  defaultValueConradAI,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  // const [selectedItems, setSelectedItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState(() => {
    const defaultValues = [];
    if (defaultValueRAF) defaultValues.push("RAF Totalizer");
    if (defaultValueCodeRoot) defaultValues.push("Code Root");
    if (defaultValueConradAI) defaultValues.push("Conrad AI");
    return defaultValues;
  });
  console.log(selectedItems, "selectedItems");
  const [form] = Form.useForm();

  const showModal = () => {
    setIsModalVisible(true);
    TestimonialData;
  };

  const handleCancel = () => {
    form.resetFields();
    setIsModalVisible(false);
  };
  const OPTIONS = [
    "Cogent AI",
    "Sedate AI",
    "RAF Totalizer",
    "Code Root",
    "Conrad AI",
  ];
  const handilservice = (selectedItems) => {
    setSelectedItems(selectedItems);
  };
  const handleSubmit = async (values) => {
    console.log("values", values)
    try {
      const response = await sendMessagePost(values);
      setIsModalVisible(false);

      setIsModalVisible(false);
    } catch (error) {
      console.error("Error submitting the form: ", error);
    }
  };

  useEffect(() => {
    form.setFieldsValue({ products: "RAF Totalizer" });
  }, []);

  return (
    <>
      <section
        className={`cta-subscribe   position-relative overflow-hidden ${
          rafBackGround ? "backgroundcolortestimonials" : ""
        }`}
        style={{ padding: "40px 0px" }}
      >
        <div>
          <div
            className={`container ${
              codeRootBacground ? "coderootBackgroundtestimonials" : ""
            }`}
          >
            <div className="row justify-content-center">
              <div className="col-lg-8 col-md-8">
                <div className="subscribe-info-wrap text-center position-relative z-2">
                  <div className="section-heading">
                    <h4 className="h5 text-warning mt-3 mb-3">
                      Let us Try! Get Free Support
                    </h4>
                    <h2 className="text-white mb-2">
                      {defaultValueRAF
                        ? "Get Started with 5 Trials!"
                        : defaultValueCodeRoot
                        ? "Discover More About CodeRoot Today!"
                        : "Transform Your Radiology Coding Today"}
                    </h2>
                    <p className="text-white">
                      {defaultValueRAF
                        ? "Would you be interested in more trails? Contact us here for more information on extended access."
                        : defaultValueCodeRoot
                        ? "Ready to enhance your coding experience? Click to get started and explore our innovative solutions today!"
                        : "Ready to enhance your coding process? Discover Conrad AI’s efficient, accurate, and compliant solutions now!"}
                    </p>
                  </div>

                  <div
                    className="theme-btn4  d-inline-block margn-left button_full_large"
                    data-aos="fade-up"
                    data-aos-duration={800}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      className="theme-btn5 font-outfit font-14  weight-700 "
                      style={{ marginRight: "10px" }}
                      onClick={showModal}
                    >
                      <div className="d-flex">
                        <div>Get Start</div>
                        <div
                          className="button_white_right_arrow"
                          style={{ marginTop: "-4px" }}
                        >
                          <ArrowRightOutlined />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal
        title={
          defaultValueRAF
            ? "Connect for More Access!"
            : defaultValueCodeRoot
            ? "Get Start With CodeRoot! "
            : "Get Start with Conrad AI"
        }
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        className="antmodalcontentmargin"
      >
        <section className="digi-contact pt-60  mt-4 ">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <div className="digi-contact-form-bg position-relative">
                  <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <div className="row">
                      <div className="col-lg-6">
                        <Form.Item
                          name="first_name"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your first name",
                            },
                          ]}
                          className="popupinputfieldheight"
                        >
                          <Input placeholder="First Name" />
                        </Form.Item>
                      </div>
                      <div className="col-lg-6">
                        <Form.Item
                          name="last_name"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your last name",
                            },
                          ]}
                          className="popupinputfieldheight"
                        >
                          <Input placeholder="Last Name" />
                        </Form.Item>
                      </div>
                      <div className="col-lg-6">
                        <Form.Item
                          name="email"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your email",
                            },
                            {
                              type: "email",
                              message: "Please enter a valid email",
                            },
                          ]}
                          className="popupinputfieldheight"
                        >
                          <Input placeholder="Email" />
                        </Form.Item>
                      </div>
                      <div className="col-lg-6">
                        <Form.Item
                          name="phone_number"
                          rules={[
                            {
                              required: true,
                              message: "Please enter your phone number",
                            },
                          ]}
                          className="popupinputfieldheight"
                        >
                          <Input placeholder="Phone" />
                        </Form.Item>
                      </div>
                      <div className="col-lg-12 popmodaldrop">
                        <Form.Item
                          name="products"
                          rules={[
                            {
                              required: true,
                              message: "Please select a product",
                            },
                          ]}
                          className="selectpopupcontact"
                        >
                          <Select
                            mode="multiple"
                            maxTagCount={2}
                            allowClear
                            placeholder="Select Products"
                            // value={selectedItems}
                            // onChange={(selectedItems) =>
                            //   handilservice(selectedItems)
                            // }
                            style={{
                              width: "100%",
                            }}
                            // defaultValue={[
                            //   defaultValueRAF
                            //     ? "RAF Totalizer"
                            //     : defaultValueCodeRoot
                            //     ? "Code Root"
                            //     : "ConradAI",
                            // ]}
                            options={OPTIONS.map((item) => ({
                              value: item,
                              label: item,
                            }))}
                          />
                        </Form.Item>
                      </div>
                      <div className="col-12">
                        <Form.Item name="message">
                          <TextArea rows={5} placeholder="Message..." />
                        </Form.Item>
                      </div>
                      <div className="col-12">
                        <Form.Item>
                          <Button
                            type="primary"
                            htmlType="submit"
                            className="theme-btn4 margin-t20 d-inline-block margn-left  font-outfit font-14  weight-700 w-100"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(28, 8, 139, 254) 0%, rgba(0, 94, 224, 238) 100%)",
                              height: "50px",
                              fontSize: "23px",
                            }}
                          >
                            SUBMIT{" "}
                          </Button>
                        </Form.Item>
                      </div>
                    </div>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Modal>
    </>
  );
};

export default CtaSubscribe;
