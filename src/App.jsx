import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Courses from './pages/Courses'
import Exercises from './pages/Exercises'
import Exams from './pages/Exams'
import Chat from './pages/Chat'
import Analytics from './pages/Analytics'
import FileUploadDemo from './pages/FileUploadDemo'
import TTSDemo from './pages/TTSDemo'
import CSSTest from './pages/CSSTest'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'

function App() {
  const [activeTab, setActiveTab] = useState('courses')

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="relative">
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-full blur-3xl animate-float" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-pink-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          </div>
          
          <div className="relative z-10 container-main section-padding">
            <Routes>
              <Route path="/" element={<FileUploadDemo />} />
              <Route path="/demo" element={<FileUploadDemo />} />
              <Route path="/tts-demo" element={<TTSDemo />} />
              <Route path="/css-test" element={<CSSTest />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/exams" element={<Exams />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/student-dashboard" element={<StudentDashboard />} />
              <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  )
}

export default App