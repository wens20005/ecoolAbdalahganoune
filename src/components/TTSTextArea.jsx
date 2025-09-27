import { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, Play, Pause, Download, VolumeX } from 'lucide-react';
import { textToSpeechService } from '../services/textToSpeech';

/**
 * Enhanced TextArea with integrated Text-to-Speech controls
 * Features: Play/Pause, Download Audio, Real-time TTS settings
 */
const TTSTextArea = ({ 
  value, 
  onChange, 
  placeholder = "Tapez votre texte en français ici...", 
  className = "",
  rows = 4,
  disabled = false,
  autoSpeak = false,
  frenchOptimized = true,
  showControls = true,
  label = null,
  id = null
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(textToSpeechService.getSettings().enabled);
  const textareaRef = useRef(null);

  // Handle TTS play/pause - optimized with useCallback for French language learning
  const handleTTSToggle = useCallback(async () => {
    if (!value?.trim()) return;

    if (isPlaying) {
      textToSpeechService.stop();
      setIsPlaying(false);
    } else {
      try {
        setIsPlaying(true);
        
        // Optimize TTS settings for French if enabled
        if (frenchOptimized) {
          const currentSettings = textToSpeechService.getSettings();
          textToSpeechService.updateSettings({
            ...currentSettings,
            language: 'fr-FR',
            rate: Math.max(0.8, currentSettings.rate - 0.1), // Slightly slower for learning
            pitch: 1.0 // Clear pitch for pronunciation
          });
        }
        
        // Set up callbacks for this specific instance
        textToSpeechService.setEventCallbacks({
          onStart: () => setIsPlaying(true),
          onEnd: () => setIsPlaying(false),
          onPause: () => setIsPlaying(false),
          onError: () => setIsPlaying(false)
        });

        await textToSpeechService.speak(value);
        setIsPlaying(false);
      } catch (error) {
        console.error('TTS Error:', error);
        setIsPlaying(false);
      }
    }
  }, [value, isPlaying, frenchOptimized]);

  // Handle audio download
  const handleDownloadAudio = async () => {
    if (!value?.trim()) return;

    try {
      const filename = `speech-${Date.now()}.wav`;
      await textToSpeechService.downloadAudio(value, filename);
    } catch (error) {
      console.error('Audio download failed:', error);
      alert('Téléchargement audio non disponible dans ce navigateur.');
    }
  };

  // Toggle TTS enabled state
  const toggleTTSEnabled = () => {
    const newState = !ttsEnabled;
    setTtsEnabled(newState);
    textToSpeechService.updateSettings({ enabled: newState });
    
    if (!newState && isPlaying) {
      textToSpeechService.stop();
      setIsPlaying(false);
    }
  };

  // Auto-speak when text changes (if enabled)
  useEffect(() => {
    if (autoSpeak && ttsEnabled && value?.trim()) {
      const timeoutId = setTimeout(() => {
        handleTTSToggle();
      }, 1000); // Delay to avoid speaking while user is typing

      return () => clearTimeout(timeoutId);
    }
  }, [value, autoSpeak, ttsEnabled, handleTTSToggle]);

  const textareaClasses = `
    w-full px-4 py-3 border border-gray-300 rounded-lg 
    focus:ring-2 focus:ring-primary-500 focus:border-primary-500 
    resize-none transition-all duration-200
    ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
    ${className}
  `.trim();

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        <textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          disabled={disabled}
          className={textareaClasses}
        />

        {/* TTS Controls Overlay */}
        {showControls && textToSpeechService.isSupported() && (
          <div className="absolute top-2 right-2 flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-200 p-1">
            {/* TTS Enable/Disable Toggle */}
            <button
              onClick={toggleTTSEnabled}
              className={`p-1.5 rounded transition-colors ${
                ttsEnabled 
                  ? 'text-primary-600 hover:bg-primary-50' 
                  : 'text-gray-400 hover:bg-gray-50'
              }`}
              title={ttsEnabled ? 'Désactiver la synthèse vocale' : 'Activer la synthèse vocale'}
            >
              {ttsEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={handleTTSToggle}
              disabled={!ttsEnabled || !value?.trim()}
              className={`p-1.5 rounded transition-colors ${
                ttsEnabled && value?.trim()
                  ? 'text-primary-600 hover:bg-primary-50' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              title={isPlaying ? 'Arrêter la lecture' : 'Lire le texte'}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>

            {/* Download Audio Button */}
            <button
              onClick={handleDownloadAudio}
              disabled={!ttsEnabled || !value?.trim()}
              className={`p-1.5 rounded transition-colors ${
                ttsEnabled && value?.trim()
                  ? 'text-primary-600 hover:bg-primary-50' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              title="Télécharger l'audio"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Speaking Indicator */}
        {isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-center space-x-2 bg-primary-50 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
<span>Lecture en cours...</span>
          </div>
        )}
      </div>

      {/* Character/Word Count with TTS Info */}
      <div className="flex justify-between items-center text-xs text-gray-500">
        <div>
          {value?.length || 0} caractères • {value?.split(/\s+/).filter(word => word.length > 0).length || 0} mots
        </div>
        
        {ttsEnabled && value?.trim() && (
          <div className="flex items-center space-x-1">
            <Volume2 className="h-3 w-3" />
            <span>Synthèse vocale prête</span>
          </div>
        )}
      </div>

      {/* TTS Availability Warning */}
      {showControls && !textToSpeechService.isSupported() && (
        <div className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded p-2">
          ⚠️ La synthèse vocale n&apos;est pas disponible dans ce navigateur.
        </div>
      )}
    </div>
  );
};

export default TTSTextArea;