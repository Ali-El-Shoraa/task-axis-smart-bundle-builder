import { environment } from "../environment/environment";

export const api_config = {
  baseURL: environment.API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
};
