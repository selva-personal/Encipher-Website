import axios from "axios";
import Swal from "sweetalert2";

axios.defaults.headers.post["Access-Control-Allow-Origin"] = "*";

const API_ENDPOINT = "https://encipherhealth.com/api";

export const eventSchedulePost = async (data) => {
  try {
    const response = await axios.post(`${API_ENDPOINT}/scheduledemo`, data);
    Swal.fire({
      icon: "success",
      title: "Schedule demo successfully!",
    });

    return response;
  } catch (err) {
    const errorMessage =
      err.response?.data?.message || "Message submission failed!";
    Swal.fire({
      icon: "error",
      title: "Schedule demo failed!",
      text: errorMessage,
    });
  }
};

export const sendMessagePost = async (data) => {
  try {
    const response = await axios.post(`${API_ENDPOINT}/sendMessage`, {
      ...data,
      products: data?.products?.length ? data?.products : ["none"],
      emailRequestedFor: "WEBSITE",
    });

    Swal.fire({
      icon: "success",
      title: "Message submitted successfully!",
    });

    return response;
  } catch (err) {
    const errorMessage =
      err.response?.data?.message || "Message submission failed!";

    Swal.fire({
      icon: "error",
      title: "Message submission failed!",
      text: errorMessage,
    });

    throw err; // Uncomment this line if you want to propagate the error further
  }
};

export const leaveaReplay = async (data, blogidentify) => {
  try {
    const response = await axios.post(`${API_ENDPOINT}/leaveareply`, {
      ...data,
      blogName: blogidentify,
      emailRequestedFor: "WEBSITE",
    });
    Swal.fire({
      icon: "success",
      title: "Leave a Reply Sucessfully!",
    });
    return response;
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Leave a Reply failed!",
      text: errorMessage,
    });
  }
};

export const servicemassage = async (data) => {
  try {
    const response = await axios.post(`${API_ENDPOINT}/leaveareplytwo`, {
      ...data,

      emailRequestedFor: "WEBSITE",
    });
    Swal.fire({
      icon: "success",
      title: "Submit Sucessfully!",
    });
    return response;
  } catch (err) {
    const errorMessage =
      err.response?.data?.message || "Message submission failed!";
    Swal.fire({
      icon: "error",
      title: "Submit failed!",
      text: errorMessage,
    });
  }
};

export const subscribePost = async (data) => {
  try {
    const response = await axios.post(`${API_ENDPOINT}/getEmail`, {
      ...data,
      emailRequestedFor: "WEBSITE",
    });
    Swal.fire({
      icon: "success",
      title: "Subscribed Successfully!",
    });
    return response;
  } catch (err) {
    const errorMessage =
      err.response?.data?.message || "Message submission failed!";
    Swal.fire({
      icon: "error",
      title: "Subscription failed!",
      text: errorMessage,
    });
  }
};

export const BlogComments = async (blogidentify) => {
  try {
    const response = await axios.get(
      `${API_ENDPOINT}/getleaveareply?blogName=${blogidentify}`
    );

    return response;
  } catch (err) {}
};
