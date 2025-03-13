import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

const fetchCsrfToken = async () => {
  try {
    const response = await axiosInstance.get('/api/csrf/');
    const csrfToken = response.data.csrfToken;
    sessionStorage.setItem('csrfToken', csrfToken); // sessionStorage 사용
    return csrfToken;
  } catch (error) {
    console.error('Error fetching CSRF token:', error);
    return Promise.reject(error); // 에러를 명시적으로 reject
  }
};

axiosInstance.interceptors.request.use(
  async (config) => {
    let csrfToken = sessionStorage.getItem('csrfToken');
    if (!csrfToken) {
      try {
        csrfToken = await fetchCsrfToken();
      } catch (error) {
        return Promise.reject(error);
      }
    }
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized! Redirecting to login...');
      // useNavigate를 사용하거나, 이벤트 버스 또는 상태 관리 라이브러리 사용
      window.location.href = '/LogIn';
    }
    console.error('Response error:', error);
    return Promise.reject(error);
  }
);

export { axiosInstance, fetchCsrfToken };