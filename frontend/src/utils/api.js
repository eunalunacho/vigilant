import axios from 'axios';

const instance = axios.create({
  baseURL: REACT_APP_BACKEND_BASE_URL,
  withCredentials: true,
});

export default instance;