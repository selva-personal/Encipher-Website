
import axios from "axios";
import Swal from 'sweetalert2'


axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';

const API_ENDPOINT ="https://encipherhealth.com/api"

export const eventSchedulePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/scheduledemo`,
        data,
      );
      Swal.fire({
        icon: "success",
        title: "Schedule demo successfully!",
      });
      
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Schedule demo failed!",
      });
      
    }
  };

  export const sendMessagePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/sendMessage`,
        data,
      );
      Swal.fire({
        icon: "success",
        title: "Message submitted successfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Message submitted failed!",
      });
    }
  };

  export const leaveaReplay = async (data,blogidentify) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/leaveareply`,
        {...data,blogName:blogidentify}
      );
      Swal.fire({
        icon: "success",
        title: "Subscribed Sucessfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Subscribed failed!",
      });
    }
  };


  export const servicemassage = async (data,service) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/leaveareplytwo`,
        { ...data, services: service },
      );
      Swal.fire({
        icon: "success",
        title: "Subscribed Sucessfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Subscribed failed!",
      });
    }
  };
 


  export const subscribePost = async (data) => {
    try {
      const response = await axios.post(
        `${API_ENDPOINT}/getEmail`,
        data,
      );
      Swal.fire({
        icon: "success",
        title: "Subscribed Sucessfully!",
      });
      return response;
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Subscribed failed!",
      });
    }
  };


  export const BlogComments = async (blogidentify) => {
    try {
      const response = await axios.get(
        `${API_ENDPOINT}/getleaveareply?blogName=${blogidentify}`,
      );
      // Swal.fire({
      //   icon: "success",
      //   title: "Subscribed Sucessfully!",
      // });
      return response;
    } catch (err) {
      // Swal.fire({
      //   icon: "error",
      //   title: "Subscribed failed!",
      // });
    }
  };
  
  