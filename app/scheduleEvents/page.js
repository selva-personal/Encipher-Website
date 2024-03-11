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
import  Toaster  from "../../components/toaster/page";
import { useCalendlyEventListener, InlineWidget } from "react-calendly";
import moment from 'moment-timezone';


const { TextArea } = Input;
const ScheduleEvents = ({ open, setOpen }) => {
  const pickerStyle={
    // ".react-datepicker":{
      width:"300px !important",
      border:"1px solid red",
    // }
  }
  const [allTimeZones, setAllTimeZones] = useState([]);
  // const timeZones = moment.tz.names();
  // setAllTimeZones(timeZones);
  const [selectedItems,setSelectedItems]=useState()
  const [form] = Form.useForm();
  const [isTimeSelect, setIsTimeSelect] = useState(null);
  const [isFormEnable, setIsFormEnable] = useState(false);
  const [isTimeShow, setIsTimeShow] = useState(false);
  const [selectDate, setSelectDate] = useState(null);
  const [toasterOpen, setToasterOpen] = useState(false);
  const [toasterCondition, setToasterCondition] = useState("SUCCESS");
  const [toasterMessage, setToasterMessage] = useState("Schedule demo Sucessfully");
  const [btnTitle, setBtnTitle] = useState("Submit");


  const timeList = [
    { label: "11:00 AM",value: "11:00"},
    { label: "12:00 PM",value: "12:00" },
    { label: "01:00 PM",value: "13:00" },
    { label: "02:00 PM",value: "14:00" },
    { label: "03:00 PM",value: "15:00" },
    { label: "04:00 PM",value: "16:00" },
    { label: "05:00 PM",value: "17:00" },
    { label: "06:00 PM",value: "18:00" },
    { label: "07:00 PM",value: "19:00" },
    { label: "08:00 PM",value: "20:00" },
  ];
  const selectTime = (value) => {
    setIsTimeSelect(value);
  };
  const onFinish = async (form) => {
    
    setBtnTitle("Loading...")
    var inputDateTime = selectDate + "T" + isTimeSelect+":00.000Z";
    const gmtDateTime = moment.tz(inputDateTime, selectedItems).utc().format('YYYY-MM-DD HH:mm:ss');
    console.log(gmtDateTime,"")
    const outputDateTime = moment(gmtDateTime).toISOString(); 
    form.datetime = outputDateTime;
    var result = await eventSchedulePost(form);
    if(result?.status == 200){
      setSelectedItems("Selected Time Zone ")
      setOpen(false);
      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("SUCCESS");
      setToasterMessage("Schedule Demo Sucessfully");
    }else{
      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("FAILURE");
      setToasterMessage("Schedule Demo Sucessfully");
    }
  };
  const onFinishFailed = (form) => {};
  const gotoForm = (form) => {

    setIsFormEnable(true);
  };
  const handilservice=(item)=>{
    setSelectedItems(item)

  }

  const handleOnChangePicker = (date) => {
    console.log(date);
    var dateForamt = moment(date).format("YYYY-MM-DD");
    setSelectDate(dateForamt)
    setIsTimeShow(true);
  };

  
  useEffect(() => {
    setIsFormEnable(false)
    setIsTimeShow(false);
    setIsTimeSelect(null); 
   }, [open]);
   useEffect(() => {
    const fetchTimeZones = () => {
      const timeZones = moment.tz.names();
      setAllTimeZones(timeZones);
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
        <div className="row" style={{display:'flex',justifyContent:'center'}}>
          <div className="col-xl-4 headsechedul" >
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
                  <img src="/assets/images/icons1/Untitled design 6.png" alt="" />
                </div>
              </div>
            </div>
            <div className={styles.detailsContainer}>
                <h4>AI Transforming Healthcare Reimbursements</h4>
            </div>
            <div className={styles.detailsContainer3}>
              <div className={styles.title}>
                <div style={{ display: "inline-block", justifyContent:"start" }}>
                  <div className="site-logo main-menu-ex homepage5 mainmenuex margin-lr10">
                    <ul style={{paddingRight:"44px"}}>
                      <li>
                        <img
                          style={{ marginLeft: "35px", color: "gray" }}
                          height={20}
                          width={20}
                          src="/assets/images/icons1/time_6862163.png"
                          alt=""
                        />
                      </li>
                      <li>
                        {" "}
                        <p style={{ marginLeft: "7px" }}>
                          30 min
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {!isFormEnable ? (
            <>
              <div className={!isTimeShow ? "col-xl-8 clickwithout" : "col-xl-5 clickwith"}>
                <div className={styles.calenderContainer}>
                  <div className={styles.calenderContainer2}>
                    <h4 className="textaignsechduel" style={{textAlign:'left'}}>Select a Date & Time</h4>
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
                          className={styles.PickerStyle}
                        />

                      </div>
                      <div className="textarea" style={{marginTop:'25px',width:'100%',display:'flex',justifyContent:'center'}}>
                        <div style={{width:'87%'}}>
                        <label ><span style={{color:'red'}}>*</span> Select Timezone</label>
                          <Select
                          showSearch
                              // mode="multiple"
                              placeholder={(
                                <div style={{ /* Add your custom placeholder styles here */
                                    // fontStyle: 'italic',
                                    color: '#727272',
                                    // fontWeight:"600px",
                                    fontSize:'15.6px',
                                    // color: #727272;
                                    // font-size: 15.6px;
                                    paddingLeft: '7px',
                                }}>
                                    
                                    Selected Time Zone
                                </div>
                                    )}
                                
                                value={selectedItems}
                                onChange={(selectedItems) => handilservice(selectedItems)}
                                  style={{ width: '100%',border:'none' }}
                                options={allTimeZones.map((item) => ({
                                value: item,
                                label: `${item} (${moment().tz(item).format('h:mm A')})`,
                                   }))}
                              />
                              </div>
                          </div>
                    </div>
                  </div>
                </div>
              </div>
              {isTimeShow ? (
                <div className="col-xl-3 timeschudel" >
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
