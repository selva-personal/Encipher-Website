import axios from "axios";

const API_ENDPOINT ="https://encipherhealth.javagcai.com/api"

export const eventSchedulePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/securityservice/gateway/scheduledemo`,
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
        `${API_ENDPOINT}/securityservice/gateway/sendMessage`,
        data,
      );
      return response;
    } catch (err) {
      console.log(err);
    }
  };


  export const subscribePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/securityservice/gateway/getEmail`,
        data,
      );
      return response;
    } catch (err) {
      console.log(err);
    }
  };
  
  