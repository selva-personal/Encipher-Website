"use client"
import { useEffect, useState } from "react";
import { Modal } from "antd";
import DatePicker from "react-datepicker";
import { Button, Form, Input, Space } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import styles from "./style.module.css";
import "react-datepicker/dist/react-datepicker.css";

const ScheduleEvents = ({ open, setOpen }) => {
  const [form] = Form.useForm();
  const [isTimeSelect, setIsTimeSelect] = useState(null);
  const [isFormEnable, setIsFormEnable] = useState(false);
  const timeList = [
    { value: "11:00 AM" },
    { value: "12:00 PM" },
    { value: "01:00 PM" },
    { value: "02:00 PM" },
    { value: "03:00 PM" },
    { value: "04:00 PM" },
    { value: "05:00 PM" },
    { value: "06:00 PM" },
    { value: "07:00 PM" },
    { value: "08:00 PM" },
  ];
  const selectTime = (value) => {
    setIsTimeSelect(value);
  };
  const onFinish = (form) => {
  };
  const onFinishFailed = (form) => {
  };
  const gotoForm = (form) => {
    setIsFormEnable(true)
  };

  return (
    <>
      <Modal open={open} centered onCancel={() => setOpen(false)} footer={false}>
        <div className="row">
          {/* <div className="col-xl-4">
          {isFormEnable ?
            <div className={styles.backArrow}  onClick={() => {
              setIsFormEnable(false);
            }}>
            <ArrowLeftOutlined className={styles.backArrowBtn} />
            </div>:null}
            <div className={styles.detailsContainer}>
              <div className={styles.title}>
           
                <h4>Encipher Health</h4>
              </div>
            </div>
            <div className={styles.detailsContainer2}>
              <div className={styles.title}>           
                <h6 className={styles.title2}>ENCIPHER HEALTH</h6>
                <h4>AI-Powered Medical Coding Consultation</h4>
                <div style={{display:"inline-block"}}>
                <div className="site-logo main-menu-ex homepage5 mainmenuex margin-lr10">
                  <ul>
                    <li><img style={{marginLeft:"35px", color:"gray"}} height={20} width={20} src="/assets/images/icons1/time_6862163.png" alt=""/></li>
                    <li> <p style={{marginLeft:"7px", color:"gray"}}>30 min</p></li>
                  </ul>
                  </div>
                
               
                </div>
              </div>
            </div>
          </div> */}
          {!isFormEnable ?
          <> 
          <div className="col-xl-5">
            <div className={styles.calenderContainer}>
              <div className={styles.calenderContainer2}>
                <h4>Select a Date & Time</h4>
                <div className={styles.calenderMain}>
                  <div className="schedules-cal p-2 dz-calender">
                    <DatePicker
                      className="form-control"
                      dateFormat="MM-dd-yyyy"
                      inline
                      minDate={new Date()}

                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-xl-3">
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
                    {item.value}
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
          </div> */}
          </>:
          
          <div className="col-xl-8">
            <div className={styles.calenderContainer}>
            <div className={styles.calenderContainer2}>
                <h4>Enter Details</h4></div>
               <div  className={styles.formContainer}>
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
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <Input name="email" className={styles.formControl}/>
                </Form.Item>
                <Form.Item
                  label="Name of the Company
"
                  name="email"
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <Input name="email" className={styles.formControl}/>
                </Form.Item>
                <Form.Item
                  label="Role
"
                  name="email"
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <Input name="email" className={styles.formControl}/>
                </Form.Item>
                <Form.Item
                  label="Current Team Size
"
                  name="email"
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <Input name="email" className={styles.formControl}/>
                </Form.Item>
                <Form.Item>
                  <Space>
                    <Button className={styles.submitBtn} type="primary" htmlType="submit">
                    Schedule Event
                    </Button>
                    <Button className={styles.resetBtn} htmlType="reset">Reset</Button>
                  </Space>
                </Form.Item>
              </Form>
               </div>
            </div>
          </div>}
        </div>
      </Modal>
    </>
  );
};

export default ScheduleEvents;
