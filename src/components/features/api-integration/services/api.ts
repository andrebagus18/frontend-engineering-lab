import axios from "axios";

const api = axios.create({
  timeout: 5000,
  headers: {
    Accept: "application/json",
  },
});

export default api;
