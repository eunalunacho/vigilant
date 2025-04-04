import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext';
import { DeviceProvider } from './context/DeviceContext';
import { EditProfileProvider } from './context/EditProfileContext';
import { UserInfoProvider } from './context/UserInfoContext';    
import { CCTVProvider } from './context/CCTVContext';
import GlobalStyles from './styles/GlobalStyles';

/* Home */
import LogIn from './pages/LogIn';
import SignUp from './pages/SignUp';
import About from './pages/About';

/* Users */
import ManagerProject from './pages/ManagerProject';
import UserDevice from './pages/UserDevice';
import CreateProject from './pages/CreateProject';
import CreateSection from './pages/CreateSection'; 
import EditProfile from './pages/EditProfile';
import WorkerInfo from './pages/WorkerInfo';
import FieldMap from './pages/FieldMap';
import CCTVMonitor from './pages/CCTVMonitor';
import Workers from './pages/Workers';
import Settings from './pages/Settings';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <UserInfoProvider>
        <EditProfileProvider>
          <ProjectProvider>
          <DeviceProvider>
          <CCTVProvider>
            <GlobalStyles />
              <Routes>
                <Route path="/LogIn" element={<LogIn />} />
                <Route path="/SignUp" element={<SignUp />} />
                <Route path="/About" element={<About />} />

                <Route path="/ManagerProject" element={<ManagerProject />} />
                <Route path="/UserDevice" element={<UserDevice />} />
                <Route path="/WorkerInfo" element={<WorkerInfo />} />

                <Route path="/CreateProject" element={<CreateProject />} />
                <Route path="/EditProfile" element={<EditProfile />} />

                {/* 동적 라우트: project/{project_name} */}
                <Route path="/FieldMap/:project_name" element={<FieldMap />} />
                <Route path="/CreateSection/:project_name" element={<CreateSection />} />
                <Route path="/CCTVMonitor/:project_name" element={<CCTVMonitor />} />
                <Route path="/Workers/:project_name" element={<Workers/>} />
                <Route path="/Settings/:project_name" element={<Settings/>} />

              </Routes>
          </CCTVProvider>
          </DeviceProvider>
          </ProjectProvider>
        </EditProfileProvider>
        </UserInfoProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
