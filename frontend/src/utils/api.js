import axios from 'axios';

axios.defaults.xsrfCookieName = "XSRF-TOKEN" 
axios.defaults.xsrfHeaderName = "X-CSRFToken"
axios.defaults.withCredentials = true; // 쿠키 포함 요청

const instance = axios.create({
  baseURL: REACT_APP_BACKEND_BASE_URL,
  withCredentials: true,
});

export default instance;