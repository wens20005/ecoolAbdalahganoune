import { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  Users, 
  BarChart3,
  BookOpen
} from 'lucide-react';

/**
 * GANOUNE Teacher Dashboard Component
 * Advanced dashboard for French language teachers
 * Features course management, student analytics, and communication tools
 */
const TeacherDashboard = () => {
  const [teacherData, setTeacherData] = useState({
    courses: [],
    recentSubmissions: [],
    studentStats: {},
    notifications: []
  });
  const [loading, setLoading] = useState(true);

  // Load teacher dashboard data - optimized with useCallback
  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Mock data for GANOUNE French learning platform
      setTeacherData({
        courses: [
          {
            id: 1,
            title: 'Français Niveau A2',
            students: 24,
            completionRate: 78,
            nextLesson: 'Les Temps du Passé',
            upcomingDeadline: '2025-01-30'
          },
          {
            id: 2,
            title: 'Grammaire Avancée B1',
            students: 18,
            completionRate: 65,
            nextLesson: 'Le Subjonctif',
            upcomingDeadline: '2025-02-02'
          }
        ],
        recentSubmissions: [
          {
            id: 1,
            student: 'Marie Dubois',
            assignment: 'Rédaction - Description',
            submittedAt: '2025-01-25T14:30:00Z',
            status: 'pending'
          },
          {
            id: 2,
            student: 'Pierre Martin',
            assignment: 'Exercice - Conjugaison',
            submittedAt: '2025-01-25T10:15:00Z',
            status: 'graded'
          }
        ],
        studentStats: {
          totalStudents: 42,
          activeStudents: 38,
          averageProgress: 72,
          completedAssignments: 156
        },
        notifications: [
          {
            id: 1,
            message: 'Nouveau devoir soumis par Marie Dubois',
            time: 'Il y a 1 heure',
            type: 'submission'
          }
        ]
      });

    } catch (error) {
      console.error('Error loading teacher dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Get completion rate color
  const getCompletionColor = (rate) => {
    if (rate >= 80) return 'text-green-600';
    if (rate >= 60) return 'text-blue-600';
    if (rate >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Tableau de bord enseignant GANOUNE
        </h1>
        <p className="text-gray-600">
          Gérez vos cours de français et suivez les progrès de vos étudiants
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Étudiants totaux</p>
              <p className="text-2xl font-bold text-gray-900">{teacherData.studentStats.totalStudents}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Étudiants actifs</p>
              <p className="text-2xl font-bold text-green-600">{teacherData.studentStats.activeStudents}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Progrès moyen</p>
              <p className="text-2xl font-bold text-blue-600">{teacherData.studentStats.averageProgress}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Devoirs corrigés</p>
              <p className="text-2xl font-bold text-purple-600">{teacherData.studentStats.completedAssignments}</p>
            </div>
            <FileText className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Courses */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BookOpen className="h-5 w-5 mr-2" />
              Mes cours
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {teacherData.courses.map((course) => (
              <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900">{course.title}</h3>
                  <span className={`text-sm font-medium ${getCompletionColor(course.completionRate)}`}>
                    {course.completionRate}%
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {course.students} étudiants • Prochaine leçon: {course.nextLesson}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">
                    Échéance: {new Date(course.upcomingDeadline).toLocaleDateString('fr-FR')}
                  </span>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.completionRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Soumissions récentes
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {teacherData.recentSubmissions.map((submission) => (
              <div key={submission.id} className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
                <div>
                  <h4 className="font-medium text-gray-900">{submission.student}</h4>
                  <p className="text-sm text-gray-600">{submission.assignment}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(submission.submittedAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  submission.status === 'graded' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {submission.status === 'graded' ? 'Corrigé' : 'En attente'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard
