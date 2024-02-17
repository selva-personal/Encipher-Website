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
      return response;
    } catch (err) {
      console.log(err);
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
  
  