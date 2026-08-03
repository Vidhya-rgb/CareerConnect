import axios from "axios";

const API = axios.create({
  baseURL: "https://careerconnect-og41.onrender.com/api",
});

export default API;