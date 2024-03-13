"use client"
import { useEffect, useState } from "react";
import { Modal, Select } from "antd";
import moment from "moment";
import DatePicker from "react-datepicker";
import { Button, Form, Input, Space } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import styles from "./style.module.css";
import "react-datepicker/dist/react-datepicker.css";
import { eventSchedulePost } from "../ApiService/apiservice";
import  Toaster  from "../../components/toaster/page";

const { TextArea } = Input;

const ScheduleEventss = ({ open, setOpen }) => {
  const [allTimeZones, setAllTimeZones] = useState([]);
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
  const handilservice=(item)=>{
    setSelectedItems(item)

  }
  const onFinish = async (form) => {
    setBtnTitle("Loading...")
    var inputDateTime = selectDate + "T" + isTimeSelect+":00.000Z";
    const gmtDateTime = moment.tz(inputDateTime, selectedItems).utc().format('YYYY-MM-DD HH:mm:ss');
    console.log(gmtDateTime,"")
    const outputDateTime = moment(gmtDateTime).toISOString(); 
    form.datetime = outputDateTime;
    var result = await eventSchedulePost(form);
    if(result?.status == 200){
      setOpen(false);

      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("SUCCESS");
      setToasterMessage("Schedule Demo Sucessfully");
      setSelectedItems("Select Timezone")
    }else{
      setBtnTitle("Submit")
      setToasterOpen(true)
      setToasterCondition("FAILURE");
      setToasterMessage("Schedule Demo Sucessfully");
    }
  };
  const onFinishFailed = (form) => {
  };
  const gotoForm = (form) => {
    setIsFormEnable(true)
  };

  const handleOnChangePicker =(date)=>{
    console.log(date);
    var dateForamt = moment(date).format("YYYY-MM-DD");
    setSelectDate(dateForamt)
    setIsTimeShow(true);
  }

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

      <Modal open={open} centered className="scheduleEventMobile" onCancel={() => setOpen(false)} footer={false}>
        <div className="row">
          {!isFormEnable ?
          <> 
            {!isTimeShow ?
          <div className="col-xl-12" 
          // style={{height:'700px'}}
          >
            <div className={styles.calenderContainer} >
              <div className={styles.calenderContainer2}>
              <div className={styles.logoheader}> 
               <div className="logoimg" style={{width:"55%"}}>
                      <img
                        src="/assets/images/icons1/Untitled design 6.png"
                        alt=""
                      />
              </div>
              </div>
                <h4 className="fontsizemobile">Select a Date</h4>
               
                <div className={styles.calenderMain} >
                  <div className="schedules-cal p-2 dz-calender">
                    <DatePicker
                      className="form-control"
                      dateFormat="MM-dd-yyyy"
                      inline
                      minDate={new Date()}
                      onChange={(date) => {
                        handleOnChangePicker(date)
                      }}
                    />
                      
                  </div>
                
                </div>
                
              </div>
            </div>
          </div>:
        
          <div className="col-xl-12">
           <div className={styles.timesContainer}>
           <div className={styles.logoheader}>
           {isTimeShow ?
            <div className={styles.backArrow}  onClick={() => {
              setIsTimeShow(false);
            }}>
            <ArrowLeftOutlined className={styles.backArrowBtn} />
            </div>:null}
               <div className="logoimg2" style={{width:"59%",marginRight:"39px"}}>
                      <img
                        src="/assets/images/icons1/Untitled design 6.png"
                        alt=""
                      />
              </div>
              </div>
              <h4 className="fontsizemobile">Select a Time</h4>
              <div className="textarea" style={{marginTop:'25px',}}>
                <div style={{width:'100%',marginBottom:'18px'}}>
              <label style={{fontSize:'15px'}}><span style={{color:'red'}}>*</span> Select Timezone</label>
                          <Select
                          showSearch
                              // mode="multiple"
                              placeholder={(
                                <div style={{ /* Add your custom placeholder styles here */
                                    // fontStyle: 'italic',
                                    color: '#727272',
                                    // fontWeight:"600px",
                                    fontSize:'13.6px',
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
              <div className={styles.calenderMain}>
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
         </div>}  
          </>:
          
          <div className="col-xl-12">
            <div className={styles.formContainerMain}>
            <div className={styles.calenderContainer2} style={{}}>
            <div className={styles.logoheader}>
           {isTimeShow ?
            <div className={styles.backArrow}  onClick={() => {
              setIsFormEnable(false);
            }}>
            <ArrowLeftOutlined className={styles.backArrowBtn} />
            </div>:null}
               <div className="logoimg2" style={{width:"55%",marginRight:"35px"}}>
                      <img
                        src="/assets/images/icons1/Untitled design 6.png"
                        alt=""
                      />
              </div>
              </div>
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
                          <Input name="email" className={styles.formControl} />
                        </Form.Item>
                        <Form.Item label="Name of the Company" name="company">
                          <Input
                            name="company"
                            className={styles.formControl}
                          />
                        </Form.Item>
                        <Form.Item label="Role" name="role">
                          <Input name="role" className={styles.formControl} />
                        </Form.Item>
                        <Form.Item label="Current Team Size" name="team_size">
                          <Input
                            name="team_size"
                            type="number"
                            className={styles.formControl}
                          />
                        </Form.Item>                    
                        <Form.Item label="Message" name="message">
                          <TextArea
                            name="message"
                            className={styles.formControl}
                            autoSize={{ minRows: 3, maxRows: 5 }}
                          />
                        </Form.Item>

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
          </div>}
        </div>
      </Modal>
      {/* <Toaster open={toasterOpen} setOpen={setToasterOpen} message={toasterMessage} condition={toasterCondition}/> */}

    </>
  );
};

export default ScheduleEventss;
