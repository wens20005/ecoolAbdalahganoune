import { useState, useEffect, useCallback } from 'react';
import { 
  CheckCircle, 
  FileText
} from 'lucide-react';

/**
 * GANOUNE Grading System Component
 * Advanced grading system for French language learning platform
 * Features AI-powered grading, rubric-based assessment, and detailed feedback
 */
const GradingSystem = ({ 
  submissionId, 
  mode = 'grade', // 'grade' or 'view'
  onGradeSubmitted,
  initialGrade = null
}) => {
  const [grade, setGrade] = useState(initialGrade || {
    score: 0,
    maxScore: 20,
    feedback: '',
    rubricScores: {},
    aiAnalysis: null,
    suggestions: [],
    strengths: [],
    areasForImprovement: []
  });
  
  const [loading, setLoading] = useState(false);
  const [_submission, _setSubmission] = useState(null);

  // Load existing grade and submission data - optimized with useCallback
  const loadExistingGrade = useCallback(async () => {
    try {
      setLoading(true);
      // Implementation would load from database
      console.log('Loading grade for submission:', submissionId);
    } catch (error) {
      console.error('Error loading grade:', error);
    } finally {
      setLoading(false);
    }
  }, [submissionId]);

  // Generate AI analysis for French language learning - optimized with useCallback
  const generateAIAnalysis = useCallback(async () => {
    try {
      // Implementation would use AI service for French language analysis
      console.log('Generating AI analysis for French learning content');
    } catch (error) {
      console.error('Error generating AI analysis:', error);
    }
  }, []);

  // Load component data
  useEffect(() => {
    if (submissionId) {
      loadExistingGrade();
      if (mode === 'grade') {
        generateAIAnalysis();
      }
    }
  }, [submissionId, mode, loadExistingGrade, generateAIAnalysis]);

  // Submit grade
  const handleSubmitGrade = async () => {
    try {
      setLoading(true);
      // Implementation would submit to database
      if (onGradeSubmitted) {
        onGradeSubmitted(grade);
      }
    } catch (error) {
      console.error('Error submitting grade:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {mode === 'grade' ? 'Noter la soumission' : 'Résultats de notation'}
        </h2>
        <p className="text-gray-600">
          Système de notation avancé pour GANOUNE - Plateforme d&apos;apprentissage du français
        </p>
      </div>

      {/* Score Section */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Note finale</h3>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-600">Notation française</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {mode === 'grade' ? (
            <input
              type="number"
              min="0"
              max="20"
              value={grade.score}
              onChange={(e) => setGrade(prev => ({...prev, score: parseFloat(e.target.value) || 0}))}
              className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
            />
          ) : (
            <span className="text-3xl font-bold text-primary-600">{grade.score}</span>
          )}
          <span className="text-xl text-gray-500">/ {grade.maxScore}</span>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            grade.score >= 16 ? 'bg-green-100 text-green-800' :
            grade.score >= 12 ? 'bg-blue-100 text-blue-800' :
            grade.score >= 8 ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {grade.score >= 16 ? 'Excellent' :
             grade.score >= 12 ? 'Bien' :
             grade.score >= 8 ? 'Assez bien' : 'Insuffisant'}
          </div>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Commentaires</h3>
        {mode === 'grade' ? (
          <textarea
            value={grade.feedback}
            onChange={(e) => setGrade(prev => ({...prev, feedback: e.target.value}))}
            placeholder="Ajoutez vos commentaires détaillés sur le travail de l'étudiant..."
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
          />
        ) : (
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">{grade.feedback}</p>
          </div>
        )}
      </div>

      {/* AI Analysis Section */}
      {grade.aiAnalysis && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Analyse IA pour l&apos;apprentissage du français
          </h3>
          <div className="prose max-w-none text-blue-800">
            <p>{grade.aiAnalysis}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {mode === 'grade' && (
        <div className="flex justify-end space-x-4">
          <button
            onClick={handleSubmitGrade}
            disabled={loading}
            className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
          >
            {loading ? 'Enregistrement...' : 'Enregistrer la note'}
          </button>
        </div>
      )}
    </div>
  );
};

export default GradingSystem
