import axios from "axios";

export const ApiUrl = axios.create({
  baseURL: "https://be-loc",
  headers: {
    "Content-Type": "application/json",
  },
});
