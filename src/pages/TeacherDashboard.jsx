import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Users, 
  Plus, 
  Edit3, 
  BarChart3, 
  MessageCircle,
  Upload,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { authService } from '../services/auth';

/**
 * GANOUNE Teacher Dashboard
 * Management interface for teachers
 */
const TeacherDashboard = () => {
  const [user, setUser] = useState(null);
  const [managedCourses, setManagedCourses] = useState([]);
  const [studentStats, setStudentStats] = useState({});
  const [recentActivity, setRecentActivity] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeacherData();
  }, []);

  const loadTeacherData = async () => {
    try {
      setLoading(true);
      const currentUser = await authService.getUserProfile();
      setUser(currentUser);

      // Sample data - replace with actual database calls
      setManagedCourses([
        {
          id: 1,
          title: "Mathématiques Avancées",
          studentsCount: 28,
          averageProgress: 65,
          status: "active"
        },
        {
          id: 2,
          title: "Algèbre Linéaire", 
          studentsCount: 24,
          averageProgress: 58,
          status: "active"
        }
      ]);

      setStudentStats({
        totalStudents: 84,
        activeStudents: 78,
        averageProgress: 55,
        pendingGrading: 23
      });

      setRecentActivity([
        {
          id: 1,
          student: "Marie Dupont",
          action: "a soumis un exercice",
          time: "Il y a 1 heure"
        },
        {
          id: 2,
          student: "Pierre Martin",
          action: "a posé une question",
          time: "Il y a 2 heures"
        }
      ]);

      setPendingTasks([
        {
          id: 1,
          title: "Corriger 12 exercices",
          priority: "high",
          dueDate: "2025-01-26"
        },
        {
          id: 2,
          title: "Préparer cours Matrices",
          priority: "medium", 
          dueDate: "2025-01-27"
        }
      ]);

    } catch (error) {
      console.error('Error loading teacher data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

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
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tableau de Bord Enseignant 👨‍🏫
          </h1>
          <p className="text-gray-600">
            Bienvenue, {user?.profile?.firstName || 'Professeur'}. Gérez vos cours et étudiants.
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Upload className="h-5 w-5" />
            <span>Importer</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Nouveau Cours</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Étudiants</p>
              <p className="text-3xl font-bold">{studentStats.totalStudents}</p>
            </div>
            <Users className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Cours Gérés</p>
              <p className="text-3xl font-bold">{managedCourses.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">À Corriger</p>
              <p className="text-3xl font-bold">{studentStats.pendingGrading}</p>
            </div>
            <Edit3 className="h-8 w-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Progression Moy.</p>
              <p className="text-3xl font-bold">{studentStats.averageProgress}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-orange-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Managed Courses */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Mes Cours</h2>
              <button className="btn-secondary text-sm">Voir Tous</button>
            </div>

            <div className="space-y-4">
              {managedCourses.map((course) => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                      <p className="text-gray-600">{course.studentsCount} étudiants</p>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      Actif
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progression moyenne</span>
                      <span>{course.averageProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-blue-500 rounded-full"
                        style={{ width: `${course.averageProgress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button className="btn-primary text-sm flex-1">Gérer</button>
                    <button className="btn-secondary text-sm">Analytics</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Activité Récente</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.student}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pending Tasks */}
          <div className="card">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Tâches Pendantes</h3>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <div key={task.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Échéance: {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                  </p>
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
                Messages Étudiants
              </button>
              <button className="w-full btn-secondary text-sm py-2">
                <Plus className="h-4 w-4 mr-2" />
                Créer Exercice
              </button>
              <button className="w-full btn-secondary text-sm py-2">
                <BarChart3 className="h-4 w-4 mr-2" />
                Voir Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;