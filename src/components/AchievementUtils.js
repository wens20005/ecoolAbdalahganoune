// Achievement utility functions and constants
// Separated from AchievementSystem.jsx to fix Fast Refresh warnings

// Hook for checking achievements - moved from component file
export const useAchievements = (userId) => {
  // Check for new achievements based on user action - enhanced for French learning
  const checkAchievements = async (actionType, actionData) => {
    // Enhanced achievement checking for GANOUNE French learning platform
    console.log('Achievement check for French learning:', { userId, actionType, actionData })
    
    // Simulate achievement rewards based on French learning activities
    const possibleAchievements = []
    
    if (actionType === 'french_exercise_complete' && actionData.score >= 18) {
      possibleAchievements.push({
        id: 'french_excellence',
        name: 'Excellence en Français',
        description: 'Obtenez 18/20 ou plus à un exercice',
        xpReward: 100
      })
    }
    
    if (actionType === 'pronunciation_practice' && actionData.sessions >= 5) {
      possibleAchievements.push({
        id: 'pronunciation_master',
        name: 'Maître de la Prononciation',
        description: 'Pratiquez la prononciation 5 fois',
        xpReward: 150
      })
    }
    
    return possibleAchievements
  }

  return {
    checkAchievements
  }
}

// Achievement configuration constants
export const ACHIEVEMENT_TYPES = {
  UPLOAD: 'upload',
  GRADE: 'grade', 
  STREAK: 'streak',
  MILESTONE: 'milestone'
}

export const BADGE_LEVELS = {
  BRONZE: 'bronze',
  SILVER: 'silver', 
  GOLD: 'gold',
  PLATINUM: 'platinum'
}

// Default achievement settings for French language learning
export const DEFAULT_ACHIEVEMENTS = [
  {
    id: 'first_upload',
    name: 'Premier téléversement',
    description: 'Téléversez votre premier fichier',
    type: ACHIEVEMENT_TYPES.UPLOAD,
    badgeLevel: BADGE_LEVELS.BRONZE,
    xpReward: 50,
    criteria: { type: 'count', target: 1 }
  },
  {
    id: 'upload_master', 
    name: 'Maître du téléversement',
    description: 'Téléversez 100 fichiers',
    type: ACHIEVEMENT_TYPES.UPLOAD,
    badgeLevel: BADGE_LEVELS.PLATINUM,
    xpReward: 1000,
    criteria: { type: 'count', target: 100 }
  },
  {
    id: 'french_beginner',
    name: 'Débutant en Français',
    description: 'Complétez votre premier exercice de français',
    type: ACHIEVEMENT_TYPES.MILESTONE,
    badgeLevel: BADGE_LEVELS.BRONZE,
    xpReward: 75,
    criteria: { type: 'french_exercise', target: 1 }
  },
  {
    id: 'pronunciation_enthusiast',
    name: 'Passionné de Prononciation',
    description: 'Utilisez la synthèse vocale 10 fois',
    type: ACHIEVEMENT_TYPES.MILESTONE,
    badgeLevel: BADGE_LEVELS.SILVER,
    xpReward: 150,
    criteria: { type: 'tts_usage', target: 10 }
  },
  {
    id: 'grammar_expert',
    name: 'Expert en Grammaire',
    description: 'Obtenez 95% ou plus à 5 exercices de grammaire',
    type: ACHIEVEMENT_TYPES.GRADE,
    badgeLevel: BADGE_LEVELS.GOLD,
    xpReward: 300,
    criteria: { type: 'grammar_score', target: 5, threshold: 95 }
  },
  {
    id: 'daily_learner',
    name: 'Apprenant Quotidien',
    description: 'Connectez-vous 7 jours consécutifs',
    type: ACHIEVEMENT_TYPES.STREAK,
    badgeLevel: BADGE_LEVELS.GOLD,
    xpReward: 250,
    criteria: { type: 'daily_streak', target: 7 }
  },
  {
    id: 'conversation_master',
    name: 'Maître de la Conversation',
    description: 'Menez 50 conversations avec l\'IA en français',
    type: ACHIEVEMENT_TYPES.MILESTONE,
    badgeLevel: BADGE_LEVELS.PLATINUM,
    xpReward: 500,
    criteria: { type: 'ai_conversations', target: 50 }
  }
]