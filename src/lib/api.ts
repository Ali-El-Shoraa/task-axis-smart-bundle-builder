import axios from "axios";
import { api_config } from "../config/api.config";

export const api = axios.create(api_config);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      console.log("Not Found Item!: ", error.config.url);
      throw new Error("Not Found Item Endpoint!: ");
    }
    return Promise.reject(error);
  },
);
