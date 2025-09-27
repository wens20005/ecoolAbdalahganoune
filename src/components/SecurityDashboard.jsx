/**
 * Security Dashboard Component
 * Monitors security events, displays statistics, and manages security settings
 */

import { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Shield, 
  Activity,
  BarChart3
} from 'lucide-react';

/**
 * GANOUNE Security Dashboard Component
 * Advanced security monitoring for French language learning platform
 * Features file scanning, threat detection, and security analytics
 */
const SecurityDashboard = ({ _userId, _userRole = 'student' }) => {
  const [securityStats, setSecurityStats] = useState({
    totalScans: 0,
    threatsDetected: 0,
    cleanFiles: 0,
    lastScanTime: null
  });
  
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load security data - optimized with useCallback
  const loadSecurityData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Mock security data for GANOUNE platform
      setSecurityStats({
        totalScans: 1247,
        threatsDetected: 3,
        cleanFiles: 1244,
        lastScanTime: new Date().toISOString()
      });

      setRecentScans([
        {
          id: 1,
          fileName: 'cours_francais_grammaire.pdf',
          scanTime: '2025-01-25T10:30:00Z',
          status: 'clean',
          fileSize: '2.4 MB',
          scanDuration: '0.8s'
        },
        {
          id: 2,
          fileName: 'exercice_conjugaison.docx',
          scanTime: '2025-01-25T09:15:00Z',
          status: 'clean',
          fileSize: '1.2 MB',
          scanDuration: '0.5s'
        }
      ]);

    } catch (error) {
      console.error('Error loading security data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSecurityData();
  }, [loadSecurityData]);

  // Get status icon and color
  const getStatusDisplay = (status) => {
    switch (status) {
      case 'clean':
        return {
          icon: <CheckCircle className="h-5 w-5 text-green-500" />,
          text: 'Sécurisé',
          bgColor: 'bg-green-50',
          textColor: 'text-green-700'
        };
      case 'threat':
        return {
          icon: <AlertCircle className="h-5 w-5 text-red-500" />,
          text: 'Menace détectée',
          bgColor: 'bg-red-50',
          textColor: 'text-red-700'
        };
      case 'scanning':
        return {
          icon: <Clock className="h-5 w-5 text-blue-500" />,
          text: 'Analyse en cours',
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-700'
        };
      default:
        return {
          icon: <AlertCircle className="h-5 w-5 text-gray-500" />,
          text: 'Statut inconnu',
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-700'
        };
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
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Tableau de bord sécurité GANOUNE
            </h1>
            <p className="text-gray-600">
              Surveillance de sécurité pour la plateforme d&apos;apprentissage du français
            </p>
          </div>
          <Shield className="h-10 w-10 text-primary-600" />
        </div>
      </div>

      {/* Security Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Analyses totales</p>
              <p className="text-2xl font-bold text-gray-900">{securityStats.totalScans.toLocaleString()}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Menaces détectées</p>
              <p className="text-2xl font-bold text-red-600">{securityStats.threatsDetected}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fichiers sécurisés</p>
              <p className="text-2xl font-bold text-green-600">{securityStats.cleanFiles.toLocaleString()}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Dernière analyse</p>
              <p className="text-sm font-bold text-gray-900">
                {securityStats.lastScanTime ? 
                  new Date(securityStats.lastScanTime).toLocaleString('fr-FR') : 
                  'Aucune'
                }
              </p>
            </div>
            <Activity className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Recent Scans */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Analyses récentes</h2>
          <p className="text-sm text-gray-600">Historique des vérifications de sécurité des fichiers</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fichier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Taille
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durée d&apos;analyse
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentScans.map((scan) => {
                const statusDisplay = getStatusDisplay(scan.status);
                return (
                  <tr key={scan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="text-sm font-medium text-gray-900">{scan.fileName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusDisplay.bgColor} ${statusDisplay.textColor}`}>
                        {statusDisplay.icon}
                        <span className="ml-1">{statusDisplay.text}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {scan.fileSize}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {scan.scanDuration}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(scan.scanTime).toLocaleString('fr-FR')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SecurityDashboard;
