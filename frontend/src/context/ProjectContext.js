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
      fetchProjectsData();
    }
    else if(
      location.pathname.startsWith('/FieldMap/')
    ){
      console.log(decodeURIComponent(location.pathname.split('/')[2]))
      setupWebSocket(decodeURIComponent(location.pathname.split('/')[2]));
      fetchFieldData(decodeURIComponent(location.pathname.split('/')[2]));
    }
    else if(
      location.pathname.startsWith('/CCTVMonitor/')
    ){
      console.log(decodeURIComponent(location.pathname.split('/')[2]))
      setupWebSocket(decodeURIComponent(location.pathname.split('/')[2]));
    }
    else if(
      location.pathname.startsWith('/Workers/')
    ){
      console.log(decodeURIComponent(location.pathname.split('/')[2]))
      setupWebSocket(decodeURIComponent(location.pathname.split('/')[2]));
      fetchfieldAccidentData(decodeURIComponent(location.pathname.split('/')[2]));
    }
    else if(
      location.pathname.startsWith('/Settings/')
    ){
      console.log(decodeURIComponent(location.pathname.split('/')[2]))
      fetchFieldData(decodeURIComponent(location.pathname.split('/')[2]));
      setupWebSocket(decodeURIComponent(location.pathname.split('/')[2]));
    }
  }, [location.pathname]);


  const [projectData, setProjectData] = useState({
    project_name: '',
    budget: '',
    project_description: '',
    start_year: '',
    start_month: '',
    start_day: '',
    end_year: '',
    end_month: '',
    end_day: '',
    polygon_path: '',
  });

  const [projectErrors, setProjectErrors] = useState({
    project_name: false,
    budget: false,
    project_description: false,
    start_year: false,
    start_month: false,
    start_day: false,
    end_year: false,
    end_month: false,
    end_day: false,
    polygon_path: false,
  });

  const [sectionData, setSectionData] = useState({
    section_name: '',
    section_description: '',
    polygon_path: '',
  });

  const [sectionErrors, setSectionErrors] = useState({
    section_name: false,
    section_description: false,
    polygon_path: false,
  });

  const [fieldData, setFieldData] = useState({
    project_name: '', 
    polygon_path: [],
    sections:[]
  });

  const [message, setMessage] = useState('');
  const [projects, setProjects] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [totalProjects, setTotalProjects] = useState(0);
  const [completedProjects, setCompletedProjects] = useState(0);
  const [ongoingProjects, setOngoingProjects] = useState(0);
  const [activityTrend, setActivityTrend] = useState([]);
  const [accidentTrend, setAccidentTrend] = useState([]);
  const [accidentCount, setAccidentCount] = useState({
    fall_count: '',
    fire_count: '',
  });
  
  const fetchProjectsData = async () => {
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

  const fetchfieldAccidentData = async (project_name) => {
    try{
      const response = await axiosInstance.get('/api/fieldstaff/dailyRecord/',
        { project_name: project_name });
        setActivityTrend(response.data.activity_trend);
        setAccidentTrend(response.data.accident_Trend);
        setAccidentCount(response.data.accidentCount);
    } catch (error){
      console.error('Error fetching field accident record data:', error);
      // 임시 데이터 설정
      setActivityTrend([
        { "date": "2023-09-01", "steps": 45670 },
        { "date": "2023-09-02", "steps": 12340 },
        { "date": "2023-09-03", "steps": 78900 },
        { "date": "2023-09-04", "steps": 56780 },
        { "date": "2023-09-05", "steps": 23450 },
        { "date": "2023-09-06", "steps": 34560 },
        { "date": "2023-09-07", "steps": 67890 },
        { "date": "2023-09-08", "steps": 12340 },
        { "date": "2023-09-09", "steps": 89010 },
        { "date": "2023-09-10", "steps": 45670 }
      ]);
      setAccidentTrend([
        { "date": "2023-09-01", "accidents": 0 },
        { "date": "2023-09-02", "accidents": 2 },
        { "date": "2023-09-03", "accidents": 1 },
        { "date": "2023-09-04", "accidents": 0 },
        { "date": "2023-09-05", "accidents": 1 },
        { "date": "2023-09-06", "accidents": 1 },
        { "date": "2023-09-07", "accidents": 4 },
        { "date": "2023-09-08", "accidents": 6 },
        { "date": "2023-09-09", "accidents": 4 },
        { "date": "2023-09-10", "accidents": 0 }
      ]);
      setAccidentCount({
        fall_count: 5,
        fire_count: 12,
      });
    }
  };

  const fetchFieldData = async (project_name) => {
    try {
      const response = await axiosInstance.get('/api/projects/polygon/',
        { project_name: project_name });
        setFieldData(response.data.field_data);
    } catch (error) {
      console.error('Error fetching field data:', error);
      // 임시 데이터 설정
      setFieldData(
        { project_name: 'Project A', 
          polygon_path: [
            {lat: 37.54487364327453, lng: 127.07309442911534},
            {lat: 37.544831110062205, lng: 127.07480031404882},
            {lat: 37.54587742004215, lng: 127.07702118311315},
            {lat: 37.54518838829184, lng: 127.08007890139012},
            {lat: 37.544975722885226, lng: 127.08519655619054},
            {lat: 37.54002470076255, lng: 127.08315807733922},
            {lat: 37.53674085182928, lng: 127.0831366196671},
            {lat: 37.54007574390507, lng: 127.07094866190343}],
          sections:[
            {
              section_name: 'Section A',
              polygon_path: [
                {lat: 37.541204486441856, lng: 127.07850254143676},
                {lat: 37.54222316979963, lng: 127.07869733213357},
                {lat: 37.542028049042024, lng: 127.0801614003438},
                {lat: 37.54098222421971, lng: 127.07999468547293}],
            },
            {
              section_name: 'Section B',
              polygon_path: [
                {lat: 37.543901174748264, lng: 127.07486162840186},
                {lat: 37.543854387602984, lng: 127.07538197695075},
                {lat: 37.544606168405025, lng: 127.07559253035842},
                {lat: 37.544651891745296, lng: 127.07504133640586}],
            },
          ],
        }
      );
    } 
  };

  const setupWebSocket = (name) => {
    if (wsRef.current) {
      wsRef.current.close();
    }

    wsRef.current = new WebSocket('ws://localhost:8000/ws/projectworkers/');

    wsRef.current.onopen = () => {
      console.log('WebSocket connected');
      wsRef.current.send(JSON.stringify({ project_name: name }));
    };

    wsRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('Received WebSocket data:', data);
        setWorkers(data);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    wsRef.current.onerror = (error) => {
      console.error('WebSocket error:', error);
      setWorkers(
        [
          { full_name: "worker A", current_steps: 4567, heart_rate: 80, location: {lat: 37.53936, lng: 127.0780,}, section: "section A", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker B", current_steps: 1234, heart_rate: 86, location: {lat: 37.53935, lng: 127.0779,}, section: "section B", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker C", current_steps: 7890, heart_rate: 78, location: {lat: 37.54134, lng: 127.0795,}, section: "section C", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker D", current_steps: 5678, heart_rate: 89, location: {lat: 37.54185, lng: 127.0780,}, section: "section D", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker E", current_steps: 2345, heart_rate: 79, location: {lat: 37.54247, lng: 127.0758,}, section: "section E", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker F", current_steps: 3456, heart_rate: 77, location: {lat: 37.54247, lng: 127.0773,}, section: "section F", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker G", current_steps: 6789, heart_rate: 95, location: {lat: 37.54257, lng: 127.0766,}, section: "section G", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
          { full_name: "worker H", current_steps: 1234, heart_rate: 97, location: {lat: 37.54309, lng: 127.0772,}, section: "section H", image_url: false, steps_sequence: [{ date: "2023-09-01", steps: 4567 }, { date: "2023-09-02", steps: 1234 }, { date: "2023-09-03", steps: 7890 }, { date: "2023-09-04", steps: 5678 }, { date: "2023-09-05", steps: 2345 }, { date: "2023-09-06", steps: 3456 }, { date: "2023-09-07", steps: 6789 }, { date: "2023-09-08", steps: 1234 }, { date: "2023-09-09", steps: 8901 }, { date: "2023-09-10", steps: 4567 }]},
        ]
      ); // 임시 데이터 설정
    };

    wsRef.current.onclose = () => {
      console.log('WebSocket disconnected');
    };
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProjectData({ ...projectData, [id]: value });
    setProjectErrors({ ...projectErrors, [id]: value === '' });
  };

  const handleSectionChange = (e) => {
    const { id, value } = e.target;
    setSectionData({ ...sectionData, [id]: value });
    setSectionErrors({ ...sectionErrors, [id]: value === '' });
  };

  const handleBudgetClick = (selectedBudget) => {
    setProjectData({ ...projectData, budget: selectedBudget });
    setProjectErrors({ ...projectErrors, budget: false });
  };

  const handleStartDateChange = (e) => { 
    const { id, value } = e.target; 
    setProjectData({ ...projectData, [id]: value }); 
    setProjectErrors({ ...projectErrors, start_date: !projectData.start_year || !projectData.start_month || !projectData.start_day }); 
  };
  const handleEndDateChange = (e) => { 
    const { id, value } = e.target; 
    setProjectData({ ...projectData, [id]: value }); 
    setProjectErrors({ ...projectErrors, end_date: !projectData.end_year || !projectData.end_month || !projectData.end_day }); 
  };

  const handlePolygonChange = ({ id, value }) => {
    setProjectData({ ...projectData, [id]: value }); // Update projectData with new polygon path
    setProjectErrors({ ...projectErrors, [id]: value === '' }); // Optionally handle errors
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    if (
      projectData.project_name &&
      projectData.budget &&
      projectData.project_description &&
      projectData.start_year &&
      projectData.start_month &&
      projectData.start_day&&
      projectData.end_year &&
      projectData.end_month&& 
      projectData.end_day &&
      projectData.polygon_path
    ) {
      try {
        const response = await axiosInstance.post('/api/projects/create/', {
          project_name: projectData.project_name,
          budget: projectData.budget,
          project_description: projectData.project_description,
          start_date: `${projectData.start_year}-${projectData.start_month}-${projectData.start_day}`,
          end_date: `${projectData.end_year}-${projectData.end_month}-${projectData.end_day}`,
          polygon_path: projectData.polygon_path,
        });
        setMessage(response.data.message);
      } catch (error) {
        setMessage(error.response.data.error);
      }
    } else {
      setMessage('Please fill out all fields correctly.');
    }
    console.log('Form submitted')
  };

  const handleSubmitSection = async (e) => {
    e.preventDefault();
    if (
      sectionData.section_name &&
      sectionData.section_description
    ) {
      try {
        const response = await axiosInstance.post('/api/projects/divide/', {
          section_name: sectionData.section_name,
          section_description: sectionData.section_description,
          polygon_path: sectionData.polygon_path,
        });
        setMessage(response.data.message);
      } catch (error) {
        setMessage(error.response.data.error);
      }
    } else {
      setMessage('Please fill out all fields correctly.');
    }
    console.log('Form submitted')
  };

  const handleProjectClick = (project) => {
    const encodedProjectName = encodeURIComponent(project.project_name);

    navigate(`/FieldMap/${encodedProjectName}/`);
  };

  return (
    <ProjectContext.Provider
      value={{
        projectData,
        projectErrors,
        sectionData,
        sectionErrors,
        message,
        projects,
        totalProjects,
        completedProjects,
        ongoingProjects,
        workers,
        fieldData,
        activityTrend,
        accidentTrend,
        accidentCount,
        handleChange,
        handleSectionChange,
        handleBudgetClick,
        handleStartDateChange,
        handleEndDateChange,
        handleSubmitProject,
        handleSubmitSection,
        handlePolygonChange,
        handleProjectClick
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export { ProjectContext, ProjectProvider };
