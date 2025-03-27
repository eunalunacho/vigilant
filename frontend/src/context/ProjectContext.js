import React, { createContext, useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, } from 'react-router-dom';
import { axiosInstance } from '../utils/api';

// Context 객체 생성
const ProjectContext = createContext();

// 프로바이더 컴포넌트
const ProjectProvider = ({ children }) => {

  const location = useLocation();
  const navigate = useNavigate();
  const wsRef = useRef(null);

  useEffect(() => {
    if(location.pathname === '/ManagerProject/'){
      fetchProjectData();
    }
    else if(location.pathname in ['/FieldMap/', '/CCTVMonitor/', '/Workers/']){
      setupWebSocket();
    }
  }, [location.pathname]);


  const [ProjectData, setProjectData] = useState({
    project_name: '',
    budget: '',
    project_description: '',
    start_year: '',
    start_month: '',
    start_day: '',
    end_year: '',
    end_month: '',
    end_day: '',
  });

  const [ProjectErrors, setProjectErrors] = useState({
    project_name: false,
    budget: false,
    project_description: false,
    start_year: false,
    start_month: false,
    start_day: false,
    end_year: false,
    end_month: false,
    end_day: false,
  });

  const [sectionData, setSectionData] = useState({
    section_name: '',
    section_description: '',
  });

  const [sectionErrors, setSectionErrors] = useState({
    section_name: false,
    section_description: false,
  });

  const [polygon_path, setPolygonPath] = useState([]);
  const [message, setMessage] = useState('');
  const [projects, setProjects] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [totalProjects, setTotalProjects] = useState(0);
  const [completedProjects, setCompletedProjects] = useState(0);
  const [ongoingProjects, setOngoingProjects] = useState(0);
  
  const fetchProjectData = async () => {
    try {
      const response = await axiosInstance.get('/api/projects/');
      setProjects(response.data.projects);
      setTotalProjects(response.data.total_projects);
      setCompletedProjects(response.data.completed_projects);
      setOngoingProjects(response.data.ongoing_projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      // 임시 데이터 설정
      setProjects([
        { project_name: 'Project A', project_description: 'Description A' },
        { project_name: 'Project B', project_description: 'Description B' },
        { project_name: 'Project C', project_description: 'Description C' },
        { project_name: 'Project D', project_description: 'Description D' },
        { project_name: 'Project E', project_description: 'Description E' },
        { project_name: 'Project F', project_description: 'Description F' },
      ]);
      setTotalProjects(6);
      setCompletedProjects(2);
      setOngoingProjects(4);
    } 
  };

  const setupWebSocket = () => {
    if (wsRef.current) {
      wsRef.current.close();
    }

    wsRef.current = new WebSocket('ws://localhost:8000/ws/workers/');

    wsRef.current.onopen = () => {
      console.log('WebSocket connected');
    };

    wsRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('Received WebSocket data:', data);
        setWorkers(
          data.map((item) => ({
            full_name: item.full_name,
            image_url: item.image_url,
            location: { lat: item.location.lat, lng: item.location.lng },
            steps: item.steps,
            heart_rate: item.heart_rate,
            section: item.section,
          }))
        );
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
        setWorkers([
          { "full_name": "worker A", "steps": 4567, "heart_rate": 80, "location": {lat: 37.53936, lng: 127.0780,}, "section": "section A" },
          { "full_name": "worker B", "steps": 1234, "heart_rate": 86, "location": {lat: 37.53935, lng: 127.07795,},"section": "section B" },
          { "full_name": "worker C", "steps": 7890, "heart_rate": 78, "location": {lat: 37.54134, lng: 127.0795,},"section": "section C" },
          { "full_name": "worker D", "steps": 5678, "heart_rate": 89, "location": {lat: 37.54185, lng: 127.0780,},"section": "section D" },
          { "full_name": "worker E", "steps": 2345, "heart_rate": 79, "location": {lat: 37.54247, lng: 127.0758,},"section": "section E" },
          { "full_name": "worker F", "steps": 3456, "heart_rate": 77, "location": {lat: 37.54247, lng: 127.0773,},"section": "section F" },
          { "full_name": "worker G", "steps": 6789, "heart_rate": 95, "location": {lat: 37.54257, lng: 127.0766,},"section": "section G" },
          { "full_name": "worker H", "steps": 1234, "heart_rate": 97, "location": {lat: 37.54309, lng: 127.0772,},"section": "section H" },
        ]); // 임시 데이터 설정
      }
    };

    wsRef.current.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    wsRef.current.onclose = () => {
      console.log('WebSocket disconnected');
    };
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProjectData({ ...ProjectData, [id]: value });
    setProjectErrors({ ...ProjectErrors, [id]: value === '' });
  };

  const handleSectionChange = (e) => {
    const { id, value } = e.target;
    setSectionData({ ...sectionData, [id]: value });
    setSectionErrors({ ...sectionErrors, [id]: value === '' });
  };

  const handleBudgetClick = (selectedBudget) => {
    setProjectData({ ...ProjectData, budget: selectedBudget });
    setProjectErrors({ ...ProjectErrors, budget: false });
  };

  const handleDateChange = (e) => { 
    const { id, value } = e.target; 
    setProjectData({ ...ProjectData, [id]: value }); 
    setProjectErrors({ ...ProjectErrors }); 
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    const hasErrors = Object.keys(ProjectData).some((key) => !ProjectData[key]);

    if (hasErrors) {
      setProjectErrors({
        project_name: !ProjectData.project_name,
        budget: !ProjectData.budget,
        project_description: !ProjectData.project_description,
        start_date: !`${ProjectData.start_year}-${ProjectData.start_month}-${ProjectData.start_day}`,
        end_date: !`${ProjectData.end_year}-${ProjectData.end_month}-${ProjectData.end_day}`,
        polygon_path: !polygon_path,
      });
      setMessage('Please fill out all fields correctly.');
      return;
    }
    try {
      const response = await axiosInstance.post('/api/projects/create/', {
        project_name: ProjectData.project_name,
        budget: ProjectData.budget,
        project_description: ProjectData.project_description,
        start_date: `${ProjectData.start_year}-${ProjectData.start_month}-${ProjectData.start_day}`,
        end_date: `${ProjectData.end_year}-${ProjectData.end_month}-${ProjectData.end_day}`,
        polygon_path: polygon_path,
      });
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response.data.error);
    }
    console.log('Form submitted');
  };

  const handleSubmitSection = async (e) => {
    e.preventDefault();
    const hasErrors = Object.keys(sectionData).some((key) => !sectionData[key]);

    if (hasErrors) {
      setSectionErrors({
        section_name: !sectionData.section_name,
        section_description: !sectionData.section_description,
      });
      setMessage('Please fill out all fields correctly.');
      return;
    }
    try {
      const response = await axiosInstance.post('/api/projects/divide/', {
        section_name: sectionData.section_name,
        section_description: sectionData.section_description,
        polygon_path: polygon_path,
      });
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response.data.error);
    }
    console.log('Form submitted');
  };

  const handleProjectClick = (project) => {
    const encodedProjectName = encodeURIComponent(project.project_name);

    navigate(`/FieldMap/${encodedProjectName}`);
  };

  return (
    <ProjectContext.Provider
      value={{
        ProjectData,
        ProjectErrors,
        sectionData,
        sectionErrors,
        polygon_path,
        message,
        projects,
        totalProjects,
        completedProjects,
        ongoingProjects,
        workers,
        handleChange,
        handleSectionChange,
        handleBudgetClick,
        handleDateChange,
        handleSubmitProject,
        handleSubmitSection,
        setPolygonPath,
        handleProjectClick
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export { ProjectContext, ProjectProvider };
