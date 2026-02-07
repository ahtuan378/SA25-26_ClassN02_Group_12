
import React, { useState } from 'react';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import OrgStructure from './components/OrgStructure';
import UserManagement from './components/UserManagement';
import Curriculum from './components/Curriculum';
import TuitionCalculator from './components/TuitionCalculator';
import Settings from './components/Settings';
import { Language, User, OrgNode, Course, KnowledgeBlock, Major, Role } from './types';
import { DUMMY_USERS, PHENIKAA_ORG, DUMMY_COURSES, DUMMY_BLOCKS, DUMMY_MAJORS } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState<Language>('vi');
  const [currentRole, setCurrentRole] = useState<Role>(Role.ADMIN);
  
  // Lifted States for persistence
  const [users, setUsers] = useState<User[]>(DUMMY_USERS);
  const [orgData, setOrgData] = useState<OrgNode>(PHENIKAA_ORG);
  const [courses, setCourses] = useState<Course[]>(DUMMY_COURSES);
  const [blocks, setBlocks] = useState<KnowledgeBlock[]>(DUMMY_BLOCKS);
  const [majors, setMajors] = useState<Major[]>(DUMMY_MAJORS);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} lang={lang} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard lang={lang} role={currentRole} />;
      case 'org': 
        return <OrgStructure lang={lang} orgData={orgData} setOrgData={setOrgData} />;
      case 'users': 
        return <UserManagement lang={lang} users={users} setUsers={setUsers} />;
      case 'curriculum': 
        return (
          <Curriculum 
            lang={lang} 
            role={currentRole}
            courses={courses} 
            setCourses={setCourses} 
            blocks={blocks} 
            setBlocks={setBlocks} 
            majors={majors}
            setMajors={setMajors}
          />
        );
      case 'tuition': 
        return <TuitionCalculator lang={lang} role={currentRole} />;
      case 'settings': 
        return <Settings lang={lang} setLang={setLang} />;
      default: 
        return <Dashboard lang={lang} role={currentRole} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      lang={lang} 
      setLang={setLang}
      currentRole={currentRole}
      setCurrentRole={setCurrentRole}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
