"use client";
import { useEffect, useState } from "react";
import { Modal, Select } from "antd";
import DatePicker from "react-datepicker";
import { Button, Form, Input, Space } from "antd";
// import moment from "moment";
import { ArrowLeftOutlined } from "@ant-design/icons";
import styles from "./style.module.css";
import "react-datepicker/dist/react-datepicker.css";
import { eventSchedulePost } from "../ApiService/apiservice";
import Toaster from "../../components/toaster/page";
import { useCalendlyEventListener, InlineWidget } from "react-calendly";
import moment from "moment-timezone";

const { TextArea } = Input;
const ScheduleEvents = ({ open, setOpen }) => {
  const pickerStyle = {
    // ".react-datepicker":{
    width: "300px !important",
    border: "1px solid red",
    // }
  };
  const [allTimeZones, setAllTimeZones] = useState([]);
  // const timeZones = moment.tz.names();
  // setAllTimeZones(timeZones);
  const [selectedItems, setSelectedItems] = useState();
  const [selectMOnth, setSelectMonth] = useState();
  const [selectDay, setSelectDay] = useState();
  const [form] = Form.useForm();
  const [isTimeSelect, setIsTimeSelect] = useState(null);
  const [isFormEnable, setIsFormEnable] = useState(false);
  const [isTimeShow, setIsTimeShow] = useState(false);
  const [selectDate, setSelectDate] = useState(null);
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState(
    "Schedule demo Sucessfully"
  );
  const [btnTitle, setBtnTitle] = useState("Submit");

  const timeList = [
    { label: "11:00 AM", value: "11:00" },
    { label: "12:00 PM", value: "12:00" },
    { label: "01:00 PM", value: "13:00" },
    { label: "02:00 PM", value: "14:00" },
    { label: "03:00 PM", value: "15:00" },
    { label: "04:00 PM", value: "16:00" },
    { label: "05:00 PM", value: "17:00" },
    { label: "06:00 PM", value: "18:00" },
    { label: "07:00 PM", value: "19:00" },
    { label: "08:00 PM", value: "20:00" },
  ];
  const selectTime = (value) => {
    setIsTimeSelect(value);
    console.log(value);
  };
  const onFinish = async (form) => {
    setBtnTitle("Loading...");
    var inputDateTime = selectDate + "T" + isTimeSelect + ":00.000Z";
    const gmtDateTime = moment
      .tz(inputDateTime, selectedItems)
      .utc()
      .format("YYYY-MM-DD HH:mm:ss");
    console.log(gmtDateTime, "");
    const outputDateTime = moment(gmtDateTime).toISOString();
    form.datetime = inputDateTime;
    var result = await eventSchedulePost(form);
    if (result?.status == 200) {
      setOpen(false);
      setBtnTitle("Submit");
      setToasterOpen(true);
      setToasterCondition("SUCCESS");
      setToasterMessage("Schedule Demo Sucessfully");
      setSelectedItems(moment.tz.guess());
    } else {
      setBtnTitle("Submit");
      setToasterOpen(true);
      setToasterCondition("FAILURE");
      setToasterMessage("Schedule Demo Sucessfully");
    }
  };
  const onFinishFailed = (form) => {};
  const gotoForm = (form) => {
    setIsFormEnable(true);
  };
  const handilservice = (item) => {
    setSelectedItems(item);
  };

  const handleOnChangePicker = (date) => {
    console.log(date);
    var alldata = moment(date);
    var dateForamt = moment(date).format("YYYY-MM-DD");
    var day = alldata.format("ddd");
    var month = alldata.format("MMM");
    console.log(day);
    setSelectDate(dateForamt);
    setSelectMonth(month);
    setSelectDay(day);
    setIsTimeShow(true);
  };

  useEffect(() => {
    setIsFormEnable(false);
    setIsTimeShow(false);
    setIsTimeSelect(null);
  }, [open]);
  useEffect(() => {
    const fetchTimeZones = () => {
      const timeZones = moment.tz.names();
      setAllTimeZones(timeZones);
      setSelectedItems(moment.tz.guess());
    };

    fetchTimeZones();
  }, []);

  return (
    <>
      {/* <div>
    <InlineWidget url='https://calendly.com/ajith-ga4' />
      </div> */}
      <Modal
        open={open}
        centered
        className={!isTimeShow ? "schedule_events_small" : "schedule_events"}
        onCancel={() => setOpen(false)}
        footer={false}
      >
        <div
          className="row"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div className="col-xl-4 headsechedul">
            {isFormEnable ? (
              <div
                className={styles.backArrow}
                onClick={() => {
                  setIsFormEnable(false);
                }}
              >
                <ArrowLeftOutlined className={styles.backArrowBtn} />
              </div>
            ) : null}
            <div className={styles.detailsContainer}>
              <div className={styles.logoheader}>
                <div className="imgsizeschudel" style={{ width: "70%" }}>
                  {/* <img  loading="lazy"src="/assets/images/icons1/Untitled design 6.png" alt="noImage" /> */}
                </div>
              </div>
            </div>
            <div className={styles.detailsContainer}>
              <h4>AI Transforming Healthcare Reimbursements</h4>
            </div>
            <div className={styles.detailsContainer3}>
              <div className={styles.title}>
                <div
                  style={{ display: "inline-block", justifyContent: "start" }}
                >
                  <div className="site-logo main-menu-ex homepage5 mainmenuex margin-lr10">
                    <ul style={{ paddingRight: "44px" }}>
                      <li>
                        <img
                          loading="lazy"
                          style={{ color: "gray", marginBottom: "4px" }}
                          height={20}
                          width={20}
                          src="/assets/images/icons1/time_6862163.png"
                          alt="noImage"
                        />
                      </li>
                      <li>
                        {" "}
                        <p
                          style={{
                            marginLeft: "7px",
                            textAlign: "end",
                            marginBottom: "0px",
                          }}
                        >
                          30 min
                        </p>
                      </li>
                    </ul>
                    <div>
                      {isFormEnable ? (
                        <>
                          <div>
                            <span>
                              <svg
                                className="iconcalander"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 448 512"
                                width="7%"
                                style={{ marginBottom: "8px" }}
                              >
                                <path
                                  fill="gray"
                                  d="M128 0c17.7 0 32 14.3 32 32V64H288V32c0-17.7 14.3-32 32-32s32 14.3 32 32V64h48c26.5 0 48 21.5 48 48v48H0V112C0 85.5 21.5 64 48 64H96V32c0-17.7 14.3-32 32-32zM0 192H448V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V192zm64 80v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H80c-8.8 0-16 7.2-16 16zm128 0v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H208c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H336zM64 400v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H80c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H208zm112 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H336c-8.8 0-16 7.2-16 16z"
                                />
                              </svg>{" "}
                              {isTimeSelect} {selectDay}, {selectMOnth}
                            </span>{" "}
                            {moment(selectDate).format("MM-DD-YYYY")}
                            {/* 12/12/2024 */}
                          </div>
                          <div>
                            <svg
                              className="iconcalander"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 512 512"
                              width="7%"
                              style={{ marginBottom: "8px" }}
                            >
                              <path
                                fill="gray"
                                d="M57.7 193l9.4 16.4c8.3 14.5 21.9 25.2 38 29.8L163 255.7c17.2 4.9 29 20.6 29 38.5v39.9c0 11 6.2 21 16 25.9s16 14.9 16 25.9v39c0 15.6 14.9 26.9 29.9 22.6c16.1-4.6 28.6-17.5 32.7-33.8l2.8-11.2c4.2-16.9 15.2-31.4 30.3-40l8.1-4.6c15-8.5 24.2-24.5 24.2-41.7v-8.3c0-12.7-5.1-24.9-14.1-33.9l-3.9-3.9c-9-9-21.2-14.1-33.9-14.1H257c-11.1 0-22.1-2.9-31.8-8.4l-34.5-19.7c-4.3-2.5-7.6-6.5-9.2-11.2c-3.2-9.6 1.1-20 10.2-24.5l5.9-3c6.6-3.3 14.3-3.9 21.3-1.5l23.2 7.7c8.2 2.7 17.2-.4 21.9-7.5c4.7-7 4.2-16.3-1.2-22.8l-13.6-16.3c-10-12-9.9-29.5 .3-41.3l15.7-18.3c8.8-10.3 10.2-25 3.5-36.7l-2.4-4.2c-3.5-.2-6.9-.3-10.4-.3C163.1 48 84.4 108.9 57.7 193zM464 256c0-36.8-9.6-71.4-26.4-101.5L412 164.8c-15.7 6.3-23.8 23.8-18.5 39.8l16.9 50.7c3.5 10.4 12 18.3 22.6 20.9l29.1 7.3c1.2-9 1.8-18.2 1.8-27.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"
                              />
                            </svg>{" "}
                            {selectedItems}
                          </div>
                        </>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            datetime
          </div>
          {!isFormEnable ? (
            <>
              <div
                className={
                  !isTimeShow ? "col-xl-8 clickwithout" : "col-xl-5 clickwith"
                }
              >
                <div className={styles.calenderContainer}>
                  <div className={styles.calenderContainer2}>
                    <h4
                      className="textaignsechduel"
                      style={{ textAlign: "left" }}
                    >
                      Select a Date & Time
                    </h4>
                    <div className={styles.calenderMain}>
                      <div className="schedules-cal dz-calender">
                        <DatePicker
                          // className={`form-control md:w-[100px] border border-indigo-600`}
                          dateFormat="MM-dd-yyyy"
                          inline
                          minDate={new Date()}
                          onChange={(date) => {
                            handleOnChangePicker(date);
                          }}
                          //   filterDate={(date) => {
                          //     // Define the specific dates you want to enable
                          //     const specificDates = [
                          //         new Date("2024-03-15"),
                          //         new Date("2024-03-16"),
                          //         new Date("2024-03-17")
                          //     ];

                          //     // Check if the current date is in the specific dates array
                          //     return specificDates.some((specificDate) =>
                          //         date.getFullYear() === specificDate.getFullYear() &&
                          //         date.getMonth() === specificDate.getMonth() &&
                          //         date.getDate() === specificDate.getDate()
                          //     );
                          // }}
                          className={styles.PickerStyle}
                        />
                      </div>
                      <div
                        className="textarea"
                        style={{
                          marginTop: "25px",
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <div style={{ width: "87%" }}>
                          <label>
                            <span style={{ color: "red" }}>*</span> Select
                            Timezone
                          </label>
                          <Select
                            showSearch
                            // mode="multiple"
                            placeholder={
                              <div
                                style={{
                                  /* Add your custom placeholder styles here */
                                  // fontStyle: 'italic',
                                  color: "#727272",
                                  // fontWeight:"600px",
                                  fontSize: "15.6px",
                                  // color: #727272;
                                  // font-size: 15.6px;
                                  paddingLeft: "7px",
                                }}
                              >
                                Selected Time Zone
                              </div>
                            }
                            value={selectedItems}
                            onChange={(selectedItems) =>
                              handilservice(selectedItems)
                            }
                            style={{ width: "100%", border: "none" }}
                            options={allTimeZones.map((item) => ({
                              value: item,
                              label: `${item} (${moment()
                                .tz(item)
                                .format("h:mm A")})`,
                            }))}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {isTimeShow ? (
                <div className="col-xl-3 timeschudel">
                  <div className={styles.timesContainer}>
                    {timeList.map((item) => (
                      <div className="d-flex">
                        <button
                          onClick={() => selectTime(item.value)}
                          className={
                            isTimeSelect != item.value
                              ? `${styles.timeBtn}`
                              : `${styles.timeClickBtn}`
                          }
                        >
                          {item.label}
                        </button>
                        {isTimeSelect == item.value ? (
                          <button
                            onClick={() => gotoForm()}
                            className={styles.nextBtn}
                          >
                            NEXT
                          </button>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <div className="col-xl-8 formsechudel">
              <div className={styles.calenderContainer}>
                <div className={styles.calenderContainer2}>
                  <h4>Enter Details</h4>
                </div>
                <div className={styles.formContainer}>
                  <Form
                    name="validateOnly"
                    layout="vertical"
                    autoComplete="off"
                    initialValues={{
                      remember: true,
                    }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                  >
                    <div className="row">
                      <div className="col-xl-6">
                        <Form.Item
                          label="Name"
                          name="name"
                          rules={[
                            {
                              required: true,
                            },
                          ]}
                        >
                          <Input name="name" className={styles.formControl} />
                        </Form.Item>
                      </div>
                      <div className="col-xl-6">
                        <Form.Item
                          label="Email"
                          name="email"
                          rules={[
                            {
                              type: "email",
                              message: "please enter a valid email!",
                            },
                            {
                              required: true,
                            },
                          ]}
                        >
                          <Input name="email" className={styles.formControl} />
                        </Form.Item>
                      </div>
                      <div className="col-xl-6">
                        <Form.Item label="Name of the Company" name="company">
                          <Input
                            name="company"
                            className={styles.formControl}
                          />
                        </Form.Item>
                      </div>
                      <div className="col-xl-6">
                        <Form.Item label="Role" name="role">
                          <Input name="role" className={styles.formControl} />
                        </Form.Item>
                      </div>
                      <div className="col-xl-6">
                        <Form.Item label="Current Team Size" name="team_size">
                          <Input
                            name="team_size"
                            type="number"
                            className={styles.formControl}
                          />
                        </Form.Item>
                      </div>
                      <div className="col-xl-12">
                        <Form.Item label="Message" name="message">
                          <TextArea
                            name="message"
                            className={styles.formControl}
                            autoSize={{ minRows: 3, maxRows: 5 }}
                          />
                        </Form.Item>
                      </div>
                    </div>

                    <Form.Item>
                      <Space>
                        <Button
                          className={styles.submitBtn}
                          type="primary"
                          htmlType="submit"
                        >
                          {btnTitle}
                        </Button>
                        <Button className={styles.resetBtn} htmlType="reset">
                          Reset
                        </Button>
                      </Space>
                    </Form.Item>
                  </Form>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
      {/* <Toaster open={toasterOpen} setOpen={setToasterOpen} message={toasterMessage} condition={toasterCondition}/> */}
    </>
  );
};

export default ScheduleEvents;
