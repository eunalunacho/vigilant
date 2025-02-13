import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext'; // 추가된 부분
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
import { DeviceProvider } from './context/DeviceContext';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <ProjectProvider>
          <DeviceProvider>
            <GlobalStyles />
            <Routes>
              <Route path="/LogIn" element={<LogIn />} />
              <Route path="/SignUp" element={<SignUp />} />
              <Route path="/About" element={<About />} />
              <Route path="/ManagerProject" element={<ManagerProject />} />
              <Route path="/UserDevice" element={<UserDevice />} />
              <Route path="/CreateProject" element={<CreateProject />} />
              <Route path="/CreateSection" element={<CreateSection />} />
            </Routes>
          </DeviceProvider>
        </ProjectProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
