import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import UploadNotes from './pages/UploadNotes';

import QuizGenerator from './pages/QuizGenerator';
import StudyPlanner from './pages/StudyPlanner';
import CodeHelper from './pages/CodeHelper';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/upload" element={<UploadNotes />} />
          <Route path="/quiz" element={<QuizGenerator />} />
          <Route path="/planner" element={<StudyPlanner />} />
          <Route path="/code" element={<CodeHelper />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
