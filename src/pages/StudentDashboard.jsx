import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  Play,
  FileText,
  Award,
  BarChart3,
  Users,
  MessageCircle
} from 'lucide-react';
import { authService } from '../services/auth';

/**
 * GANOUNE Student Dashboard Component
 * 
 * Features:
 * - Comprehensive student overview with course progress
 * - Achievement tracking and badge system
 * - Recent activity feed with real-time updates
 * - Upcoming deadlines and assignment tracking
 * - Quick access to courses and communication tools
 * - Progress analytics and performance metrics
 * 
 * @returns {JSX.Element} StudentDashboard component
 */
const StudentDashboard = () => {
  // State management for dashboard data
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
  const [achievementBadges, setAchievementBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  /**
   * Load student dashboard data
   * Optimized for performance with proper error handling
   */
  useEffect(() => {
    const loadStudentData = async () => {
      try {
        setLoading(true);
        const currentUser = await authService.getUserProfile();
        setUser(currentUser);

        // Load enrolled courses with progress tracking
        setEnrolledCourses([
          {
            id: 1,
            title: "Mathématiques Avancées",
            teacher: "Mme. Dubois",
            progress: 65,
            totalLessons: 12,
            completedLessons: 8,
            nextLesson: "Algèbre Linéaire",
            status: "active",
            image: "/images/math-course.jpg"
          },
          {
            id: 2,
            title: "Sciences Physiques",
            teacher: "M. Martin",
            progress: 42,
            totalLessons: 15,
            completedLessons: 6,
            nextLesson: "Électricité",
            status: "active",
            image: "/images/physics-course.jpg"
          },
          {
            id: 3,
            title: "Histoire de France",
            teacher: "Mme. Leroy",
            progress: 89,
            totalLessons: 10,
            completedLessons: 9,
            nextLesson: "Révision Finale",
            status: "near_completion",
            image: "/images/history-course.jpg"
          }
        ]);

        // Load recent activity with activity types
        setRecentActivity([
          {
            id: 1,
            type: "lesson_completed",
            course: "Mathématiques Avancées",
            title: "Completed: Équations Différentielles",
            time: "Il y a 2 heures",
            icon: CheckCircle,
            color: "green"
          },
          {
            id: 2,
            type: "exercise_submitted",
            course: "Sciences Physiques",
            title: "Exercise submitted: Lois de Newton",
            time: "Il y a 1 jour",
            icon: FileText,
            color: "blue"
          },
          {
            id: 3,
            type: "message_received",
            course: "Histoire de France",
            title: "New message from Mme. Leroy",
            time: "Il y a 2 jours",
            icon: MessageCircle,
            color: "purple"
          }
        ]);

        // Load upcoming deadlines
        setUpcomingDeadlines([
          {
            id: 1,
            course: "Mathématiques Avancées",
            title: "Examen - Chapitre 8",
            dueDate: "2025-01-30",
            daysLeft: 5,
            type: "exam"
          },
          {
            id: 2,
            course: "Sciences Physiques",
            title: "Projet - Expérience Pendule",
            dueDate: "2025-02-05",
            daysLeft: 11,
            type: "project"
          }
        ]);

        // Load achievement badges
        setAchievementBadges([
          { id: 1, name: "Premier Pas", icon: "🎯", earned: true },
          { id: 2, name: "Assidu", icon: "📚", earned: true },
          { id: 3, name: "Excellence", icon: "⭐", earned: true },
          { id: 4, name: "Collaborateur", icon: "🤝", earned: false },
          { id: 5, name: "Leader", icon: "👑", earned: false }
        ]);

      } catch (error) {
        console.error('Error loading student data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStudentData();
  }, []);

  /**
   * Get progress bar color based on completion percentage
   * @param {number} progress - Progress percentage
   * @returns {string} CSS class for progress color
   */
  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  /**
   * Get deadline urgency styling
   * @param {number} days - Days until deadline
   * @returns {string} CSS classes for deadline styling
   */
  const getDaysLeftColor = (days) => {
    if (days <= 3) return 'text-red-600 bg-red-50';
    if (days <= 7) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  // Loading state with proper skeleton UI
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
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
          Bonjour, {user?.profile?.firstName || "Étudiant"} ! 👋
        </h1>
        <p className="text-gray-600">
          Voici votre tableau de bord GANOUNE. Continuez votre parcours d&apos;apprentissage !
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Cours Actifs</p>
              <p className="text-3xl font-bold">{enrolledCourses.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Leçons Terminées</p>
              <p className="text-3xl font-bold">
                {enrolledCourses.reduce((sum, course) => sum + course.completedLessons, 0)}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Badges Gagnés</p>
              <p className="text-3xl font-bold">
                {achievementBadges.filter(badge => badge.earned).length}
              </p>
            </div>
            <Award className="h-8 w-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Progression Moyenne</p>
              <p className="text-3xl font-bold">
                {Math.round(enrolledCourses.reduce((sum, course) => sum + course.progress, 0) / enrolledCourses.length)}%
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-orange-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Courses */}
        <div className="lg:col-span-2 space-y-6">
          {/* Enrolled Courses */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Mes Cours</h2>
              <button className="btn-secondary text-sm">Voir Tous</button>
            </div>

            <div className="space-y-4">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {course.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        Enseignant: {course.teacher}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{course.completedLessons}/{course.totalLessons} leçons</span>
                        <span>•</span>
                        <span>{course.progress}% terminé</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        course.status === 'active' ? 'bg-green-100 text-green-800' : 
                        course.status === 'near_completion' ? 'bg-blue-100 text-blue-800' : 
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {course.status === 'active' ? 'Actif' : 
                         course.status === 'near_completion' ? 'Bientôt Fini' : 'Autre'}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progression</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(course.progress)}`}
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Next Lesson */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-600">
                      <Play className="h-4 w-4 mr-2" />
                      <span>Prochaine: {course.nextLesson}</span>
                    </div>
                    <button className="btn-primary text-sm px-4 py-2">
                      Continuer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Activité Récente</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const IconComponent = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-full ${
                      activity.color === 'green' ? 'bg-green-100 text-green-600' :
                      activity.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.course}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Échéances Proches</h3>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">{deadline.title}</h4>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDaysLeftColor(deadline.daysLeft)}`}>
                      {deadline.daysLeft}j
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{deadline.course}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Échéance: {new Date(deadline.dueDate).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Badges d&apos;Achievement</h3>
            <div className="grid grid-cols-3 gap-3">
              {achievementBadges.map((badge) => (
                <div key={badge.id} className={`text-center p-3 rounded-lg border-2 transition-all ${
                  badge.earned 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}>
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div className="text-xs font-medium text-gray-900">{badge.name}</div>
                  {badge.earned && (
                    <div className="text-xs text-green-600 mt-1">✓ Obtenu</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Actions Rapides</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-sm py-2">
                <MessageCircle className="h-4 w-4 mr-2" />
                Messages
              </button>
              <button className="w-full btn-secondary text-sm py-2">
                <Users className="h-4 w-4 mr-2" />
                Groupes d&apos;Étude
              </button>
              <button className="w-full btn-secondary text-sm py-2">
                <Clock className="h-4 w-4 mr-2" />
                Planning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;