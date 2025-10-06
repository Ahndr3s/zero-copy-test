import axios from "axios";
import getEnvVariables from "../helpers/getEnvVariables";

const { LOCAL_HOST } = getEnvVariables();
const Api = axios.create({
  baseURL: "http://localhost:4000",
});

// CONFIGURE REQUEST INTERCEPTORS
// Api.interceptors.request.use(config => {

//     config.headers = {
//         ...config.headers,
//         'x-token': localStorage.getItem('token')
//     }
//     return config
// })
Api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers["x-token"] = token;
  }

  return config;
});

export default Api;
