// Comprehensive Demo Page for Advanced File Upload System
import { useState, useEffect } from 'react'
import { 
  Upload, 
  Shield, 
  Zap, 
  Trophy, 
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  Award
} from 'lucide-react'
import Hero from '../components/Hero'
import { FeatureCard, StatCard, Toast, Badge } from '../components/UIComponents'
import AdvancedFileUpload from '../components/AdvancedFileUpload'
import TeacherDashboard from '../components/TeacherDashboard'
import UploadHistory from '../components/UploadHistory'
import AchievementSystem from '../components/AchievementSystem'
import { databaseService } from '../database/services'

const FileUploadDemo = () => {
  const [currentUser] = useState('demo-user-123')
  const [currentView, setCurrentView] = useState('upload')
  const [demoStats, setDemoStats] = useState({
    totalUploads: 0,
    securityScans: 0,
    conversions: 0,
    achievements: 0
  })
  const [showToast, setShowToast] = useState(false)
  const [toastData, setToastData] = useState({})

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load or create demo user stats
        const stats = await databaseService.getUserStats(currentUser)
        setDemoStats({
          totalUploads: stats.totalUploads || 12,
          securityScans: stats.cleanScans || 8,
          conversions: stats.autoConversions || 5,
          achievements: stats.achievementsUnlocked || 3
        })
      } catch (error) {
        console.log('Demo mode - using mock data')
        // Mock data for demo
        setDemoStats({
          totalUploads: 12,
          securityScans: 8,
          conversions: 5,
          achievements: 3
        })
      }
    }
    loadData()
  }, [currentUser])

  const handleUploadSuccess = (uploadResult, originalFile, savedFile, metadata) => {
    console.log('📁 File uploaded successfully:', {
      uploadResult,
      originalFile: originalFile.name,
      savedFile,
      security: metadata.securityScan,
      conversion: metadata.conversion
    })

    // Update demo stats
    setDemoStats(prev => ({
      ...prev,
      totalUploads: prev.totalUploads + 1,
      securityScans: metadata.securityScan?.riskLevel === 'clean' ? prev.securityScans + 1 : prev.securityScans,
      conversions: metadata.conversion ? prev.conversions + 1 : prev.conversions
    }))

    // Show success toast
    showToastMessage('success', 'Téléchargement Réussi !', `Fichier "${originalFile.name}" téléchargé avec succès`)
  }

  const handleUploadError = (error, file) => {
    console.error('❌ Échec du téléchargement:', error, file.name)
    showToastMessage('error', 'Échec du Téléchargement', `Échec du téléchargement de "${file.name}": ${error.message}`)
  }

  const showToastMessage = (type, title, message) => {
    setToastData({ type, title, message })
    setShowToast(true)
  }

  const getViewContent = () => {
    switch (currentView) {
      case 'upload':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                🚀 Système Avancé de Téléchargement
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Téléchargez vos fichiers en toute confiance. Notre système offre une analyse de sécurité en temps réel, 
                une conversion automatique de format et un suivi des progrès.
              </p>
            </div>
            
            <AdvancedFileUpload
              userId={currentUser}
              courseId="demo-course"
              multiple={true}
              maxFiles={5}
              onUploadSuccess={handleUploadSuccess}
              onUploadError={handleUploadError}
              className="mb-6"
            />
            
            {/* Recent Activity */}
            <div className="card-minimal">
              <h4 className="font-semibold text-gray-900 mb-4">Activité Récente</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span className="text-gray-600">document.pdf téléchargé et analysé</span>
                  <Badge variant="success" size="sm">Propre</Badge>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Zap className="h-4 w-4 text-blue-600" />
                  <span className="text-gray-600">image.jpg convertie en WebP</span>
                  <Badge variant="info" size="sm">Optimisé</Badge>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Trophy className="h-4 w-4 text-orange-600" />
                  <span className="text-gray-600">Succès débloqué : Premier Téléchargement</span>
                  <Badge variant="warning" size="sm">+10 XP</Badge>
                </div>
              </div>
            </div>
          </div>
        )
        
      case 'history':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                📂 Historique des Téléchargements
              </h3>
              <p className="text-gray-600">
                Suivez tous vos fichiers téléchargés avec des analyses détaillées et des informations de statut.
              </p>
            </div>
            <UploadHistory 
              userId={currentUser}
              courseId="demo-course"
            />
          </div>
        )
        
      case 'teacher':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                👩‍🏫 Tableau de Bord Enseignant
              </h3>
              <p className="text-gray-600">
                Aperçu complet des activités étudiantes, des progrès et de la gestion des fichiers.
              </p>
            </div>
            <TeacherDashboard 
              teacherId={currentUser}
            />
          </div>
        )
        
      case 'achievements':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                🏆 Système de Succès
              </h3>
              <p className="text-gray-600">
                Débloquez des succès et suivez vos progrès en utilisant la plateforme.
              </p>
            </div>
            
            {/* Achievement Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  title: 'Premiers Pas', 
                  description: 'Téléchargez votre premier fichier', 
                  icon: '🎯', 
                  progress: demoStats.totalUploads > 0 ? 100 : 0,
                  unlocked: demoStats.totalUploads > 0 
                },
                { 
                  title: 'Conscient de la Sécurité', 
                  description: 'Réussir 10 analyses de sécurité', 
                  icon: '🛡️', 
                  progress: Math.min((demoStats.securityScans / 10) * 100, 100),
                  unlocked: demoStats.securityScans >= 10 
                },
                { 
                  title: 'Expert en Efficacité', 
                  description: 'Convertir automatiquement 5 fichiers', 
                  icon: '⚙️', 
                  progress: Math.min((demoStats.conversions / 5) * 100, 100),
                  unlocked: demoStats.conversions >= 5 
                },
                { 
                  title: 'Maître des Fichiers', 
                  description: 'Télécharger 25 fichiers au total', 
                  icon: '📚', 
                  progress: Math.min((demoStats.totalUploads / 25) * 100, 100),
                  unlocked: demoStats.totalUploads >= 25 
                },
                { 
                  title: 'Chasseur de Succès', 
                  description: 'Débloquer 5 succès', 
                  icon: '🏆', 
                  progress: Math.min((demoStats.achievements / 5) * 100, 100),
                  unlocked: demoStats.achievements >= 5 
                },
                { 
                  title: 'Guerrier de la Semaine', 
                  description: 'Télécharger des fichiers 7 jours d’affilée', 
                  icon: '⚡', 
                  progress: 30,
                  unlocked: false 
                }
              ].map((achievement, index) => (
                <div 
                  key={index}
                  className={`card-minimal transition-all duration-300 ${
                    achievement.unlocked 
                      ? 'border-yellow-300 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-glow' 
                      : 'opacity-70 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                    {achievement.unlocked && (
                      <Badge variant="success" size="sm">Débloqué</Badge>
                    )}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                          : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                      }`}
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 text-right">
                    {Math.round(achievement.progress)}% Complet
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
        
      default:
        return <div>Select a view from the tabs above</div>
    }
  }

  const viewTabs = [
    { id: 'upload', name: 'Téléchargement', icon: Upload },
    { id: 'achievements', name: 'Succès', icon: Trophy },
    { id: 'history', name: 'Historique', icon: Clock },
    { id: 'teacher', name: 'Vue Enseignant', icon: Users },
  ]

  // Add missing handler for achievement unlocked
  const handleAchievementUnlocked = (achievement) => {
    setDemoStats(prev => ({
      ...prev,
      achievements: prev.achievements + 1
    }))
    showToastMessage('success', 'Succès Débloqué !', `Vous avez gagné : ${achievement.title}`)
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <Hero
        subtitle="Plateforme d'Apprentissage Intelligent"
        title="Système Avancé de Gestion de Fichiers"
        description="Découvrez des téléchargements de fichiers fluides avec analyse de sécurité IA, conversions automatiques et suivi gamifié des progrès d'apprentissage."
        primaryAction={{ text: 'Commencer le Téléchargement', onClick: () => setCurrentView('upload') }}
        secondaryAction={{ text: 'Voir la Démo', onClick: () => {} }}
        stats={[
          { value: demoStats.totalUploads.toLocaleString(), label: 'Fichiers Téléchargés' },
          { value: demoStats.securityScans.toLocaleString(), label: 'Analyses de Sécurité' },
          { value: demoStats.conversions.toLocaleString(), label: 'Conversions Auto' },
          { value: demoStats.achievements.toLocaleString(), label: 'Succès' },
        ]}
      />

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          icon={Shield}
          title="Analyse de Sécurité"
          description="Détection avancée de virus et analyse des menaces alimentée par l'IA pour tous les fichiers téléchargés."
          color="blue"
        />
        <FeatureCard
          icon={Zap}
          title="Conversion Auto"
          description="Optimisation intelligente des formats de fichiers et conversions automatiques pour une meilleure compatibilité."
          color="emerald"
        />
        <FeatureCard
          icon={Trophy}
          title="Gamification"
          description="Système de succès avec suivi des progrès pour rendre l'apprentissage plus engageant et amusant."
          color="orange"
        />
        <FeatureCard
          icon={BarChart3}
          title="Analytiques"
          description="Informations détaillées et métriques sur les modèles de téléchargement, la sécurité et le comportement des utilisateurs."
          color="purple"
        />
      </div>

      {/* Stats Dashboard */}
      <div className="card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-gray-900">Aperçu du Tableau de Bord</h2>
          <Badge variant="success">Démo En Direct</Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Upload}
            value={demoStats.totalUploads}
            label="Total Téléchargements"
            trend={12}
            color="blue"
          />
          <StatCard
            icon={Shield}
            value={demoStats.securityScans}
            label="Analyses Nettes"
            trend={8}
            color="emerald"
          />
          <StatCard
            icon={Zap}
            value={demoStats.conversions}
            label="Conversions"
            trend={-2}
            color="purple"
          />
          <StatCard
            icon={Award}
            value={demoStats.achievements}
            label="Succès"
            trend={15}
            color="orange"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="card">
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-4">
          {viewTabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  currentView === tab.id
                    ? 'bg-gradient-to-r from-primary-50 to-indigo-50 text-primary-700 shadow-soft border border-primary-200'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{tab.name}</span>
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="min-h-96">
          {getViewContent()}
        </div>
      </div>

      {/* Toast Notification */}
      <Toast
        show={showToast}
        type={toastData.type}
        title={toastData.title}
        message={toastData.message}
        onClose={() => setShowToast(false)}
      />

      {/* Achievement System Component */}
      <AchievementSystem 
        userId={currentUser}
        onAchievementUnlocked={handleAchievementUnlocked}
      />
    </div>
  )
}

export default FileUploadDemo