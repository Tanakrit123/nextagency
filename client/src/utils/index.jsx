import axios from "axios";

const BaseURL =
  window.location.hostname === "localhost"
    ? "http://localhost:3001/"
    : "https://backend.nexttimeagency.online/";
const http = axios.create({
  baseURL: BaseURL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
export { BaseURL, http };
