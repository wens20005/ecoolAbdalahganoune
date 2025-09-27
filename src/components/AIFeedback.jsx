/**
 * AI Feedback Component
 * Displays AI-powered analysis, corrections, and personalized feedback
 */

import { useState, useEffect, useCallback } from 'react';
import { 
  CheckCircle, 
  Brain,
  TrendingUp,
  FileText
} from 'lucide-react';

/**
 * GANOUNE AI Feedback Component
 * Advanced AI-powered feedback system for French language learning
 * Features intelligent content analysis, personalized suggestions, and progress tracking
 */
const AIFeedback = ({ 
  content, 
  _submissionType = 'text', 
  _userId,
  onFeedbackGenerated 
}) => {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysisResults, setAnalysisResults] = useState({
    grammar: null,
    vocabulary: null,
    structure: null,
    fluency: null
  });

  // Perform AI analysis - optimized with useCallback for French learning
  const performAnalysis = useCallback(async () => {
    if (!content?.trim()) return;

    try {
      setLoading(true);
      
      // Mock AI analysis for French language learning
      const mockFeedback = {
        score: 85,
        strengths: [
          'Excellente utilisation des temps verbaux',
          'Vocabulaire riche et varié',
          'Structure cohérente du texte'
        ],
        improvements: [
          'Attention aux accords du participe passé',
          'Diversifier les connecteurs logiques',
          'Améliorer la ponctuation'
        ],
        detailedAnalysis: {
          grammar: {
            score: 88,
            issues: ['Accord du participe passé ligne 3'],
            suggestions: ['Utiliser "elle a mangé" au lieu de "elle a mangée"']
          },
          vocabulary: {
            score: 90,
            richness: 'Excellent',
            suggestions: ['Considérer utiliser "néanmoins" au lieu de "mais"']
          },
          structure: {
            score: 82,
            coherence: 'Bonne',
            suggestions: ['Ajouter des transitions entre les paragraphes']
          }
        },
        recommendations: [
          'Réviser les règles d\'accord du participe passé',
          'Pratiquer l\'usage des connecteurs logiques',
          'Lire des textes littéraires pour enrichir le style'
        ]
      };

      setFeedback(mockFeedback);
      setAnalysisResults(mockFeedback.detailedAnalysis);

      if (onFeedbackGenerated) {
        onFeedbackGenerated(mockFeedback);
      }

    } catch (error) {
      console.error('Error performing AI analysis:', error);
    } finally {
      setLoading(false);
    }
  }, [content, onFeedbackGenerated]);

  // Trigger analysis when content changes
  useEffect(() => {
    if (content?.trim()) {
      const timeoutId = setTimeout(() => {
        performAnalysis();
      }, 1000); // Debounce analysis

      return () => clearTimeout(timeoutId);
    }
  }, [content, performAnalysis]);

  // Get score color based on performance
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Get score background color
  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-green-50 border-green-200';
    if (score >= 75) return 'bg-blue-50 border-blue-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-center space-x-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
          <span className="text-gray-600">Analyse IA en cours...</span>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
        <Brain className="h-12 w-12 text-gray-400 mx-auto mb-3" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Analyse IA GANOUNE
        </h3>
        <p className="text-gray-600">
          Tapez du contenu pour recevoir une analyse intelligente et des suggestions d&apos;amélioration.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className={`rounded-lg border p-6 ${getScoreBg(feedback.score)}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Score global d&apos;analyse IA
            </h3>
            <p className="text-sm text-gray-600">
              Évaluation complète de votre contenu français
            </p>
          </div>
          <div className="text-center">
            <div className={`text-3xl font-bold ${getScoreColor(feedback.score)}`}>
              {feedback.score}
            </div>
            <div className="text-sm text-gray-500">/ 100</div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(analysisResults).map(([category, analysis]) => (
          <div key={category} className="bg-white rounded-lg shadow-sm border p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900 capitalize">
                {category === 'grammar' ? 'Grammaire' :
                 category === 'vocabulary' ? 'Vocabulaire' :
                 category === 'structure' ? 'Structure' : 'Fluidité'}
              </h4>
              <span className={`text-lg font-bold ${getScoreColor(analysis?.score || 0)}`}>
                {analysis?.score || 0}
              </span>
            </div>
            {analysis?.suggestions && (
              <div className="space-y-1">
                {analysis.suggestions.slice(0, 2).map((suggestion, index) => (
                  <p key={index} className="text-xs text-gray-600">
                    • {suggestion}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Strengths */}
      <div className="bg-green-50 rounded-lg border border-green-200 p-6">
        <div className="flex items-center mb-4">
          <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
          <h3 className="text-lg font-semibold text-green-900">Points forts</h3>
        </div>
        <ul className="space-y-2">
          {feedback.strengths.map((strength, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span className="text-green-800">{strength}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
        <div className="flex items-center mb-4">
          <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-blue-900">Améliorations suggérées</h3>
        </div>
        <ul className="space-y-2">
          {feedback.improvements.map((improvement, index) => (
            <li key={index} className="flex items-start">
              <span className="text-blue-600 mr-2">→</span>
              <span className="text-blue-800">{improvement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendations */}
      <div className="bg-purple-50 rounded-lg border border-purple-200 p-6">
        <div className="flex items-center mb-4">
          <FileText className="h-5 w-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold text-purple-900">Recommandations d&apos;apprentissage</h3>
        </div>
        <ul className="space-y-2">
          {feedback.recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start">
              <span className="text-purple-600 mr-2">📚</span>
              <span className="text-purple-800">{recommendation}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AIFeedback;
