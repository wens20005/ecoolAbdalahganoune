import { useState, useEffect, useCallback } from 'react';
import { 
  Play, 
  Lock, 
  CheckCircle, 
  FileText, 
  Video, 
  Users,
  Clock,
  Star,
  ChevronRight,
  Plus,
  BookOpen
} from 'lucide-react';
import { authService } from '../services/auth';

/**
 * GANOUNE Course Viewer with Sequential Lesson Management
 * 
 * Features:
 * - Sequential lesson progression with lock/unlock mechanics
 * - Progress tracking and completion status
 * - Role-based access (student/teacher)
 * - Interactive lesson content with video support
 * - Material downloads and resources
 * - Achievement system integration
 * 
 * @param {string} courseId - Unique identifier for the course
 * @param {function} onClose - Callback function to close the viewer
 * @returns {JSX.Element} CourseViewer component
 */
const CourseViewer = ({ courseId, onClose }) => {
  // State management for course data
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [userRole, setUserRole] = useState('student');
  const [loading, setLoading] = useState(true);

  /**
   * Load course data and user progress
   * Optimized with useCallback to prevent unnecessary re-renders
   */
  const loadCourseData = useCallback(async () => {
    try {
      setLoading(true);
      const user = await authService.getUserProfile();
      setUserRole(user?.role || 'student');

      // Load course information
      setCourse({
        id: courseId,
        title: "Mathématiques Avancées",
        description: "Cours complet de mathématiques niveau terminale scientifique",
        instructor: "Mme. Dubois",
        totalLessons: 12,
        estimatedDuration: "24 heures",
        difficulty: "Avancé",
        enrolledStudents: 28,
        rating: 4.7
      });

      // Load lessons with sequential structure
      setLessons([
        {
          id: 1,
          title: "Introduction aux Fonctions",
          description: "Découverte des fonctions mathématiques de base",
          type: "video",
          duration: "45 min",
          materials: ["intro-functions.pdf", "exercises-1.pdf"],
          videoUrl: "/videos/lesson1.mp4",
          isRequired: true,
          order: 1,
          prerequisites: []
        },
        {
          id: 2,
          title: "Dérivées et Applications",
          description: "Calcul différentiel et applications pratiques",
          type: "mixed",
          duration: "60 min",
          materials: ["derivatives.pdf", "practice-sheet.pdf"],
          videoUrl: "/videos/lesson2.mp4",
          isRequired: true,
          order: 2,
          prerequisites: [1]
        },
        {
          id: 3,
          title: "Intégrales Définies",
          description: "Calcul intégral et méthodes de résolution",
          type: "document",
          duration: "90 min",
          materials: ["integrals-guide.pdf", "examples.pdf"],
          isRequired: true,
          order: 3,
          prerequisites: [1, 2]
        },
        {
          id: 4,
          title: "Équations Différentielles",
          description: "Introduction aux équations différentielles",
          type: "video",
          duration: "75 min",
          materials: ["diff-equations.pdf"],
          videoUrl: "/videos/lesson4.mp4",
          isRequired: true,
          order: 4,
          prerequisites: [2, 3]
        },
        {
          id: 5,
          title: "Exercices Pratiques",
          description: "Mise en pratique des concepts appris",
          type: "exercise",
          duration: "120 min",
          materials: ["practice-problems.pdf"],
          isRequired: false,
          order: 5,
          prerequisites: [1, 2, 3]
        }
      ]);

      // Load user progress
      setUserProgress({
        1: { completed: true, score: 85, completedAt: "2025-01-20" },
        2: { completed: true, score: 92, completedAt: "2025-01-22" },
        3: { completed: false, score: null, completedAt: null },
        4: { completed: false, score: null, completedAt: null },
        5: { completed: false, score: null, completedAt: null }
      });

    } catch (error) {
      console.error('Error loading course data:', error);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    loadCourseData();
  }, [loadCourseData]);

  /**
   * Check if a lesson is unlocked based on prerequisites
   * @param {Object} lesson - Lesson object
   * @returns {boolean} Whether the lesson is unlocked
   */
  const isLessonUnlocked = (lesson) => {
    // Teachers can access all lessons
    if (userRole === 'teacher' || userRole === 'admin') return true;
    
    // Check if all prerequisites are completed
    return lesson.prerequisites.every(prereqId => 
      userProgress[prereqId]?.completed === true
    );
  };

  /**
   * Get appropriate icon for lesson status
   * @param {Object} lesson - Lesson object
   * @returns {Component} Icon component
   */
  const getLessonIcon = (lesson) => {
    if (!isLessonUnlocked(lesson)) return Lock;
    if (userProgress[lesson.id]?.completed) return CheckCircle;
    
    switch (lesson.type) {
      case 'video': return Video;
      case 'document': return FileText;
      case 'exercise': return Star;
      default: return Play;
    }
  };

  /**
   * Get lesson status string
   * @param {Object} lesson - Lesson object
   * @returns {string} Status string
   */
  const getLessonStatus = (lesson) => {
    if (!isLessonUnlocked(lesson)) return 'locked';
    if (userProgress[lesson.id]?.completed) return 'completed';
    return 'available';
  };

  /**
   * Get CSS classes for lesson status
   * @param {string} status - Status string
   * @returns {string} CSS classes
   */
  const getLessonStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'available': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'locked': return 'bg-gray-100 text-gray-500 border-gray-200';
      default: return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  /**
   * Handle lesson selection
   * @param {Object} lesson - Selected lesson
   */
  const handleLessonClick = (lesson) => {
    if (isLessonUnlocked(lesson)) {
      setSelectedLesson(lesson);
    }
  };

  /**
   * Mark lesson as complete and update progress
   * @param {number} lessonId - Lesson ID to mark complete
   */
  const markLessonComplete = async (lessonId) => {
    try {
      // Update user progress - replace with actual database call
      setUserProgress(prev => ({
        ...prev,
        [lessonId]: {
          completed: true,
          score: 100, // Would come from actual completion logic
          completedAt: new Date().toISOString()
        }
      }));
      
      // Show success message
      alert('Leçon marquée comme terminée !');
    } catch (error) {
      console.error('Error marking lesson complete:', error);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] flex">
        {/* Sidebar - Lesson List */}
        <div className="w-1/3 border-r border-gray-200 p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h2>
            <p className="text-gray-600 text-sm mb-4">{course.description}</p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {course.enrolledStudents} étudiants
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {course.estimatedDuration}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 mb-3">Leçons ({lessons.length})</h3>
            
            {lessons.map((lesson) => {
              const status = getLessonStatus(lesson);
              const IconComponent = getLessonIcon(lesson);
              const isUnlocked = isLessonUnlocked(lesson);
              
              return (
                <div
                  key={lesson.id}
                  onClick={() => handleLessonClick(lesson)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedLesson?.id === lesson.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : getLessonStatusColor(status)
                  } ${!isUnlocked ? 'cursor-not-allowed opacity-60' : 'hover:shadow-md'}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${
                      status === 'completed' ? 'bg-green-500 text-white' :
                      status === 'available' ? 'bg-blue-500 text-white' :
                      'bg-gray-400 text-white'
                    }`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-900 truncate">
                        {lesson.order}. {lesson.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {lesson.description}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{lesson.duration}</span>
                        {status === 'completed' && userProgress[lesson.id]?.score && (
                          <span className="text-xs font-medium text-green-600">
                            {userProgress[lesson.id].score}%
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {isUnlocked && (
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {userRole === 'teacher' && (
            <button className="w-full btn-primary mt-6 text-sm">
              <Plus className="h-4 w-4 mr-2" />
              Ajouter Leçon
            </button>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {selectedLesson ? selectedLesson.title : 'Sélectionnez une leçon'}
              </h1>
              {selectedLesson && (
                <p className="text-gray-600 mt-2">{selectedLesson.description}</p>
              )}
            </div>
            <button 
              onClick={onClose}
              className="btn-secondary text-sm"
            >
              Fermer
            </button>
          </div>

          {selectedLesson ? (
            <div className="space-y-6">
              {/* Lesson Content */}
              <div className="card">
                {selectedLesson.type === 'video' && selectedLesson.videoUrl && (
                  <div className="mb-6">
                    <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                      <div className="text-white text-center">
                        <Video className="h-16 w-16 mx-auto mb-4 opacity-60" />
                        <p className="text-lg">Lecteur Vidéo</p>
                        <p className="text-sm opacity-75">Cliquez pour lire: {selectedLesson.videoUrl}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="prose max-w-none">
                  <h3>Contenu de la leçon</h3>
                  <p>
                    Cette section contiendrait le contenu détaillé de la leçon &quot;{selectedLesson.title}&quot;. 
                    Dans un vrai système GANOUNE, ceci serait chargé dynamiquement depuis la base de données 
                    et pourrait inclure du texte formaté, des images, des exercices interactifs, etc.
                  </p>
                </div>
              </div>

              {/* Materials */}
              {selectedLesson.materials && selectedLesson.materials.length > 0 && (
                <div className="card">
                  <h3 className="font-bold text-gray-900 mb-4">Ressources</h3>
                  <div className="space-y-2">
                    {selectedLesson.materials.map((material, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-gray-500" />
                          <span className="text-gray-900">{material}</span>
                        </div>
                        <button className="btn-secondary text-sm">Télécharger</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-between items-center">
                {userRole === 'student' && (
                  <button
                    onClick={() => markLessonComplete(selectedLesson.id)}
                    disabled={userProgress[selectedLesson.id]?.completed}
                    className={`btn-primary ${
                      userProgress[selectedLesson.id]?.completed ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {userProgress[selectedLesson.id]?.completed ? (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Terminé
                      </>
                    ) : (
                      'Marquer comme terminé'
                    )}
                  </button>
                )}

                {userRole === 'teacher' && (
                  <div className="flex space-x-2">
                    <button className="btn-secondary">Modifier</button>
                    <button className="btn-primary">Voir Analytics</button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <div className="text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Sélectionnez une leçon pour commencer</p>
                <p className="text-sm">Cliquez sur une leçon déverrouillée dans la liste</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseViewer;