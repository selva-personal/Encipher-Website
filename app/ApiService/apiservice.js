import { message } from "antd";
import axios from "axios";

axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';

const API_ENDPOINT ="https://encipherhealth.com/api"

export const eventSchedulePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/scheduledemo`,
        data,
      );
      return response;
    } catch (err) {
      console.log(err);
    }
  };

  export const sendMessagePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/sendMessage`,
        data,
      );
      message.success("Message submitted successfully!");
      return response;
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        message.error(err.response.data.message);
      } else {
        message.error("Failed to submit message");
      }
      console.log(err);
      throw err;
    }
  };
 


  export const subscribePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/getEmail`,
        data,
      );
      return response;
    } catch (err) {
      console.log(err);
    }
  };
  
  