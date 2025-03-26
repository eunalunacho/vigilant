import React, { createContext, useState, useEffect } from 'react';
import { useNavigate, useLocation, } from 'react-router-dom';
import { axiosInstance } from '../utils/api';

// Context 객체 생성
const ProjectContext = createContext();

// 프로바이더 컴포넌트
const ProjectProvider = ({ children }) => {

  const location = useLocation();
  useEffect(() => {
    if(location.pathname === '/ManagerProject/'){
      fetchData();
    }
  }, [location.pathname]);


  const [formData, setFormData] = useState({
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

  const [sectionData, setSectionData] = useState({
    project_name: '',
    project_description: '',
  });

  const [polygon_path, setPolygonPath] = useState([]);
  const [errors, setErrors] = useState({
    project_name: false,
    budget: false,
    project_description: false,
  });

  const [sectionErrors, setSectionErrors] = useState({
    project_name: false,
    project_description: false,
  });

  const [message, setMessage] = useState('');
  const [projects, setProjects] = useState([]);
  const [totalProjects, setTotalProjects] = useState(0);
  const [completedProjects, setCompletedProjects] = useState(0);
  const [ongoingProjects, setOngoingProjects] = useState(0);

  const navigate = useNavigate();
  
  const fetchData = async () => {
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

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: value === '' });
  };

  const handleSectionChange = (e) => {
    const { id, value } = e.target;
    setSectionData({ ...sectionData, [id]: value });
    setSectionErrors({ ...sectionErrors, [id]: value === '' });
  };

  const handleBudgetClick = (selectedBudget) => {
    setFormData({ ...formData, budget: selectedBudget });
    setErrors({ ...errors, budget: false });
  };

  const handleDateChange = (e) => { 
    const { id, value } = e.target; 
    setFormData({ ...formData, [id]: value }); 
    setErrors({ ...errors }); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hasErrors = Object.keys(formData).some((key) => !formData[key]);

    if (hasErrors) {
      setErrors({
        project_name: !formData.project_name,
        budget: !formData.budget,
        project_description: !formData.project_description,
      });
      setMessage('Please fill out all fields correctly.');
      return;
    }
    try {
      const response = await axiosInstance.post('/api/projects/create/', {
        project_name: formData.project_name,
        budget: formData.budget,
        project_description: formData.project_description,
        start_date: `${formData.start_year}-${formData.start_month}-${formData.start_day}`,
        end_date: `${formData.end_year}-${formData.end_month}-${formData.end_day}`,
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
        formData,
        polygon_path,
        errors,
        sectionData,
        sectionErrors,
        message,
        projects,
        totalProjects,
        completedProjects,
        ongoingProjects,
        handleChange,
        handleSectionChange,
        handleBudgetClick,
        handleDateChange,
        handleSubmit,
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
