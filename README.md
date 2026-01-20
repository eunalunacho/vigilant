# Vigilant: 건설 작업자 안전 모니터링 시스템

![Thumbnail](./thumbnail.png)  

## 1. 프로젝트 개요

본 프로젝트는 지상 건설 현장에서 작업자의 생체 신호(GPS, 심박수, 가속도) 및 CCTV 영상 데이터를 실시간으로 수집·분석하여, 추락·심박 이상·화재와 같은 위험 상황을 자동으로 감지하고 관리자에게 알림을 전송하는 안전 모니터링 시스템을 구축하는 것을 목표로 합니다.

ESP32 기반 웨어러블 디바이스를 활용해 심박수, 움직임, 버튼 입력 등의 데이터를 수집하며, 화재는 CCTV로 촬영된 영상을 분석해 감지합니다. 수집된 데이터는 Django 기반 서버로 전송되어 분석 및 시각화되며, 관리자용 React 대시보드에서 실시간으로 모니터링할 수 있습니다.

---

## 2. 주요 기능

- **작업자 실시간 위치(GPS) 모니터링**
- **웨어러블 기기(ESP32) 기반 생체 신호 및 사고 정보 수집**
- **심박수, 가속도, 긴급 버튼 입력 등 실시간 데이터 분석**
- **CCTV 영상 기반 AI 화재 감지 (YOLO 모델 활용)**
- **Django REST API 서버 및 React 대시보드 실시간 시각화**
- **WebSocket 기반 실시간 데이터 스트리밍**
- **위험 상황 발생 시 관리자 웹 푸시 알림 및 로그 관리**

---

## 3. 기대 효과 및 적용 분야

- **사고 즉시 대응**: 실시간 감지 및 관리자 알림으로 인명 피해 최소화
- **관리 효율성 향상**: 여러 작업자의 상태를 한 번에 관리, 데이터 기반 사고 분석
- **확장성**: 건설 현장 외에도 물류, 재난 구조 등 다양한 고위험 산업 현장에 적용 가능

---

## 4. 프로젝트 실행 방법

> ⚠️ **반드시 `.env` 파일이 필요합니다.**  
> 프로젝트 루트(backend, frontend, docker-compose.yml과 같은 위치)에 `.env` 파일을 생성하고,  
> 아래와 같이 환경변수를 설정해야 합니다.  
> 예시:
> ```
> SECRET_KEY="YOUR_SECRET_KEY"
> DEBUG=True
> DB_NAME="YOUR_DB_NAME"
> DB_USER="YOUR_DB_USER"
> DB_PASSWORD="YOUR_PASSWORD"
> DB_HOST="YOUR_DB_HOST"
> DB_PORT=5432
> REACT_APP_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
> ```

### 4.1 Backend (Django) 의존성 설치

1. Python 3.x 및 pip 설치
2. 가상환경 생성 및 활성화 (권장)
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. 의존성 설치
   ```bash
   pip install -r requirements.txt
   ```
   > `requirements.txt` 파일에는 Django, Django REST Framework, 기타 필요한 패키지가 명시되어 있습니다.[1][2][6][9]

### 4.2 Frontend (React) 세팅

1. Node.js (LTS) 설치
2. 프로젝트 디렉터리에서 다음 명령 실행
   ```bash
   npm install
   ```
3. 개발 서버 실행
   ```bash
   npm start
   ```
   > React 프로젝트는 `create-react-app` 또는 `Vite` 등으로 초기화되어 있습니다.[3][7]

### 4.3 Docker를 통한 통합 실행

1. Docker 및 Docker Compose 설치
2. 프로젝트 루트에서 다음 명령 실행
   ```bash
   docker-compose up --build
   ```
   - Django(backend), React(frontend), (선택) PostgreSQL(DB) 컨테이너가 함께 실행됩니다.[4][5][8][10][11]
3. 서비스 접속
   - Django: http://localhost:8000
   - React: http://localhost:3000

> 컨테이너 중지:  
> `docker compose down`

---

## 5. 폴더 구조 예시

```
project-root/
│
├── backend/           # Django 프로젝트
│   ├── requirements.txt
│   └── ...
├── frontend/          # React 프로젝트
│   ├── package.json
│   └── ...
├── docker-compose.yml
└── README.md
```

