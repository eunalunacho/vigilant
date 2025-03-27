import axios from 'axios';

// CSRF 토큰을 저장할 변수
let csrfToken = null;

// CSRF 토큰 가져오기 함수
const fetchCsrfToken = async () => {
  try {
    const response = await axios.get('/api/csrf/', {
      withCredentials: true,
    });
    csrfToken = response.data.csrfToken;
    sessionStorage.setItem('csrfToken', csrfToken);
    return csrfToken;
  } catch (error) {
    console.error('❌ CSRF 토큰 가져오기 실패:', error);
    return null;
  }
};

// Axios 인스턴스 생성
const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

// 요청 인터셉터 설정 (모든 요청에 CSRF 토큰 적용)
axiosInstance.interceptors.request.use(
  async (config) => {
    // 세션 스토리지에 저장된 CSRF 토큰 가져오기
    csrfToken = sessionStorage.getItem('csrfToken');

    // CSRF 토큰이 없으면 가져오기
    if (!csrfToken) {
      console.log("🔄 CSRF 토큰이 없어서 가져오는 중...");
      csrfToken = await fetchCsrfToken();
    }

    // CSRF 토큰이 있으면 요청 헤더에 추가
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken;
    } else {
      console.warn("⚠ CSRF 토큰이 없어서 요청을 보내지 않습니다.");
    }
    
    return config;
  },
  (error) => {
    console.error('❌ 요청 인터셉터 에러:', error);
    return Promise.reject(error);
  }
);

// 응답 인터셉터 설정 (401 오류 시 로그인 페이지로 리다이렉트)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('⚠ 401 Unauthorized! 로그인 페이지로 이동...');
      window.location.href = '/LogIn';
    }
    console.error('❌ 응답 인터셉터 에러:', error);
    return Promise.reject(error);
  }
);

// 애플리케이션이 시작될 때 CSRF 토큰 미리 가져오기
// fetchCsrfToken();

export { axiosInstance, fetchCsrfToken };
