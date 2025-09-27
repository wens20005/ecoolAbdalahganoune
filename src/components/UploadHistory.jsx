/**
 * Upload History and Student Progress Tracking Component
 * Displays comprehensive upload timeline, progress metrics, and achievements
 */

import { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  Upload, 
  Clock, 
  Download,
  Search,
  Eye
} from 'lucide-react';

/**
 * GANOUNE Upload History Component
 * Track and display upload history with analytics for French learning platform
 */
const UploadHistory = ({ userId, onClose }) => {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Load user upload data - optimized with useCallback
  const loadUserData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Mock upload data for GANOUNE French learning platform
      setUploads([
        {
          id: 1,
          fileName: 'Rédaction_Français_A2.pdf',
          course: 'Français Niveau A2',
          size: 2048576,
          uploadedAt: '2025-01-25T10:30:00Z',
          status: 'graded',
          grade: 85,
          feedback: 'Excellent travail sur la structure narrative.'
        },
        {
          id: 2,
          fileName: 'Exercice_Conjugaison.docx',
          course: 'Grammaire Française',
          size: 1048576,
          uploadedAt: '2025-01-24T14:15:00Z',
          status: 'completed',
          grade: 92,
          feedback: 'Très bonne maîtrise des temps verbaux.'
        }
      ]);

    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      loadUserData();
    }
  }, [userId, loadUserData]);

  const filteredUploads = uploads.filter(upload => {
    const matchesFilter = filterType === 'all' || upload.status === filterType;
    const matchesSearch = upload.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         upload.course?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'graded': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <Clock className="h-16 w-16 text-blue-600 mx-auto mb-4 animate-spin" />
            <h3 className="text-xl font-semibold mb-2">Chargement de vos progrès</h3>
            <p className="text-gray-600">Récupération de votre historique et réalisations...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Upload className="h-8 w-8" />
              <div>
                <h2 className="text-2xl font-bold">Historique des téléversements</h2>
                <p className="text-blue-100">Suivez vos soumissions et vos progrès</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-150px)]">
          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher vos téléversements..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="completed">Terminé</option>
              <option value="graded">Noté</option>
              <option value="pending">En attente</option>
              <option value="failed">Échoué</option>
            </select>
          </div>

          {/* Upload List */}
          <div className="space-y-4">
            {filteredUploads.length > 0 ? (
              filteredUploads.map((upload) => (
                <div
                  key={upload.id}
                  className="border rounded-xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <h4 className="font-semibold text-gray-800">{upload.fileName}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(upload.status)}`}>
                          {upload.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div>
                          <span className="font-medium">Cours:</span> {upload.course || 'N/A'}
                        </div>
                        <div>
                          <span className="font-medium">Taille:</span> {formatFileSize(upload.size)}
                        </div>
                        <div>
                          <span className="font-medium">Téléversé:</span> {new Date(upload.uploadedAt).toLocaleDateString('fr-FR')}
                        </div>
                        <div>
                          <span className="font-medium">Note:</span> {upload.grade ? `${upload.grade}/20` : 'En attente'}
                        </div>
                      </div>
                      {upload.feedback && (
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                          {upload.feedback}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button className="flex items-center space-x-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                        <Eye className="h-4 w-4" />
                        <span>Voir</span>
                      </button>
                      <button className="flex items-center space-x-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                        <Download className="h-4 w-4" />
                        <span>Télécharger</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Upload className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun téléversement trouvé</h3>
                <p className="text-gray-500">Aucun fichier ne correspond à vos critères de recherche.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadHistory;
