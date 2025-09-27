import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  BookOpen, 
  FileEdit, 
  Calendar, 
  MessageCircle, 
  BarChart3,
  GraduationCap,
  Upload,
  Users,
  TestTube,
  Menu,
  X,
  Sparkles
} from 'lucide-react'

const Navigation = () => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const tabs = [
    { id: 'student-dashboard', name: 'Tableau Étudiant', icon: BarChart3, path: '/student-dashboard', color: 'text-blue-600' },
    { id: 'teacher-dashboard', name: 'Tableau Enseignant', icon: Users, path: '/teacher-dashboard', color: 'text-green-600' },
    { id: 'demo', name: 'Téléchargement', icon: Upload, path: '/demo', color: 'text-blue-600' },
    { id: 'css-test', name: 'Test CSS', icon: TestTube, path: '/css-test', color: 'text-purple-600' },
    { id: 'courses', name: 'Cours', icon: BookOpen, path: '/courses', color: 'text-emerald-600' },
    { id: 'exercises', name: 'Exercices', icon: FileEdit, path: '/exercises', color: 'text-orange-600' },
    { id: 'exams', name: 'Examens', icon: Calendar, path: '/exams', color: 'text-red-600' },
    { id: 'chat', name: 'Chat IA', icon: MessageCircle, path: '/chat', color: 'text-indigo-600' },
    { id: 'analytics', name: 'Analytiques', icon: BarChart3, path: '/analytics', color: 'text-teal-600' },
  ]

  return (
    <>
      {/* Main Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-soft">
        <div className="container-main">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <GraduationCap className="h-8 w-8 text-primary-600 group-hover:text-primary-700 transition-colors duration-300" />
                <Sparkles className="h-3 w-3 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-display font-bold text-gradient">PlatformeÉdu</span>
                <div className="text-xs text-gray-500 font-medium">Apprentissage Intelligent</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = location.pathname === tab.path || 
                               (location.pathname === '/' && tab.path === '/demo')
                
                return (
                  <Link
                    key={tab.id}
                    to={tab.path}
                    className={`group flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-50 to-indigo-50 text-primary-700 shadow-soft border border-primary-100'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50/80'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-primary-600' : 'group-hover:text-primary-500'} transition-colors duration-300`} />
                    <span className="font-medium text-sm">{tab.name}</span>
                    {isActive && (
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-all duration-300"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div className="fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-gray-200/50 shadow-2xl animate-slide-up">
            <div className="container-main py-6">
              <div className="grid grid-cols-2 gap-3">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  const isActive = location.pathname === tab.path || 
                                 (location.pathname === '/' && tab.path === '/demo')
                  
                  return (
                    <Link
                      key={tab.id}
                      to={tab.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex flex-col items-center space-y-2 p-4 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-primary-50 to-indigo-50 text-primary-700 shadow-soft border border-primary-100'
                          : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50/80'
                      }`}
                    >
                      <div className={`p-2 rounded-xl ${
                        isActive 
                          ? 'bg-primary-100' 
                          : 'bg-gray-100 group-hover:bg-primary-50'
                      }`}>
                        <Icon className={`h-5 w-5 ${
                          isActive 
                            ? 'text-primary-600' 
                            : 'text-gray-500 group-hover:text-primary-500'
                        } transition-colors duration-300`} />
                      </div>
                      <span className="font-medium text-sm text-center">{tab.name}</span>
                      {isActive && (
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navigation