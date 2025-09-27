import { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, Settings, Key, Volume2, VolumeX, Play, Pause, Download } from 'lucide-react'
import TTSSettings from '../components/TTSSettings'
import TTSTextArea from '../components/TTSTextArea'
import { textToSpeechService } from '../services/textToSpeech'

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant IA. Je suis là pour vous aider avec toutes vos questions sur vos études. Que souhaitez-vous savoir ?",
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [newMessage, setNewMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_OPENAI_API_KEY || localStorage.getItem('openai_api_key') || '')
  const [showSettings, setShowSettings] = useState(false)
  const [showTTSSettings, setShowTTSSettings] = useState(false)
  const [ttsSettings, setTtsSettings] = useState(textToSpeechService.getSettings())
  const [playingMessageId, setPlayingMessageId] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Set up TTS event callbacks
    textToSpeechService.setEventCallbacks({
      onStart: (utterance) => {
        // Find which message is being played
        const messageId = utterance.messageId
        if (messageId) setPlayingMessageId(messageId)
      },
      onEnd: () => {
        setPlayingMessageId(null)
      },
      onError: (error) => {
        setPlayingMessageId(null)
        console.error('TTS Error:', error)
      }
    })
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const saveApiKey = () => {
    if (apiKey) {
      localStorage.setItem('openai_api_key', apiKey)
    }
    setShowSettings(false)
  }

  const sendMessage = async () => {
    if (!newMessage.trim()) return

    if (!apiKey) {
      // Check if API key is available from environment or localStorage
      const envApiKey = import.meta.env.VITE_OPENAI_API_KEY
      if (!envApiKey) {
        alert('Veuillez définir votre clé API OpenAI dans les paramètres en premier.')
        setShowSettings(true)
        return
      }
    }

    const userMessage = {
      id: Date.now(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')
    setIsLoading(true)

    try {
      // Make actual OpenAI API call
      const response = await callOpenAI(newMessage)
      
      const aiMessage = {
        id: Date.now() + 1,
        text: response,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])

      // Auto-play TTS if enabled
      if (ttsSettings.enabled && ttsSettings.autoPlay) {
        setTimeout(() => {
          speakMessage(aiMessage)
        }, 500)
      }
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: "Je suis désolé, j'ai rencontré une erreur. Veuillez vérifier votre clé API et réessayer.",
        sender: 'ai',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  // Call OpenAI API
  const callOpenAI = async (message) => {
    if (!apiKey) {
      throw new Error('Clé API OpenAI non configurée')
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'Tu es un assistant IA éducatif serviable et expert. Réponds en français et aide les étudiants avec leurs questions académiques. Sois pédagogique et encourageant.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 1000,
          temperature: 0.7
        })
      })

      if (!response.ok) {
        throw new Error(`Erreur API OpenAI: ${response.status}`)
      }

      const data = await response.json()
      return data.choices[0].message.content
    } catch (error) {
      console.warn('Erreur API OpenAI, utilisation de la simulation:', error)
      // Fallback to simulation if API fails
      return await simulateAIResponse(message)
    }
  }

  // Simulate AI response (fallback when API is unavailable)
  const simulateAIResponse = async (message) => {
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const responses = [
      "C'est une excellente question ! Laissez-moi vous aider à mieux comprendre ce concept.",
      "Je peux vous aider avec ça. Voici ce que vous devez savoir...",
      "Basé sur votre question, je pense que la meilleure approche serait...",
      "Laissez-moi vous expliquer cela étape par étape.",
      "C'est un sujet intéressant ! Voici quelques informations utiles :",
    ]
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    if (message.toLowerCase().includes('math')) {
      return `${randomResponse} Les mathématiques, c'est comprendre les modèles et la pensée logique. Souhaitez-vous que je vous aide avec un problème de math spécifique ?`
    } else if (message.toLowerCase().includes('science')) {
      return `${randomResponse} La science est fascinante ! Il s'agit de comprendre comment le monde fonctionne par l'observation et l'expérimentation. Quel domaine de la science vous intéresse ?`
    } else {
      return `${randomResponse} Je suis là pour vous aider avec toutes vos questions académiques. N'hésitez pas à poser des questions sur n'importe quel sujet !`
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const speakMessage = async (message) => {
    if (!ttsSettings.enabled || !message.text) return

    try {
      // Stop any currently playing message
      if (playingMessageId) {
        textToSpeechService.stop()
        setPlayingMessageId(null)
      }

      setPlayingMessageId(message.id)
      
      // Create a custom utterance with message ID for tracking
      const utterance = await textToSpeechService.speak(message.text)
      if (utterance) {
        utterance.messageId = message.id
      }
    } catch (error) {
      console.error('Failed to speak message:', error)
      setPlayingMessageId(null)
    }
  }

  const stopSpeaking = () => {
    textToSpeechService.stop()
    setPlayingMessageId(null)
  }

  const downloadMessageAudio = async (message) => {
    if (!message.text) return
    
    try {
      const filename = `ai-response-${message.id}.wav`
      await textToSpeechService.downloadAudio(message.text, filename)
    } catch (error) {
      console.error('Failed to download audio:', error)
    }
  }

  const handleTTSSettingsChange = (newSettings) => {
    setTtsSettings(newSettings)
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assistant Chat IA</h1>
          <p className="text-gray-600 mt-2">Posez n&apos;importe quelle question et obtenez une aide instantanée</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowTTSSettings(true)}
            className={`btn-secondary flex items-center space-x-2 ${
              ttsSettings.enabled ? 'bg-green-50 border-green-200 text-green-700' : ''
            }`}
            title="Text-to-Speech Settings"
          >
            {ttsSettings.enabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            <span>Voice</span>
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      <div className="card h-full flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-lg mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-600 text-white'
              }`}>
                {message.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              
              <div className={`flex-1 max-w-xs lg:max-w-md ${
                message.sender === 'user' ? 'text-right' : ''
              }`}>
                <div className={`p-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white border border-gray-200'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  
                  {/* TTS Controls for AI messages */}
                  {message.sender === 'ai' && ttsSettings.enabled && (
                    <div className="flex items-center space-x-2 mt-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => playingMessageId === message.id ? stopSpeaking() : speakMessage(message)}
                        className="flex items-center space-x-1 text-xs text-gray-600 hover:text-primary-600 transition-colors"
                        title={playingMessageId === message.id ? 'Stop speaking' : 'Read aloud'}
                      >
                        {playingMessageId === message.id ? (
                          <>
                            <Pause className="h-3 w-3" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Play</span>
                          </>
                        )}
                      </button>
                      
                      <button
                        onClick={() => downloadMessageAudio(message)}
                        className="flex items-center space-x-1 text-xs text-gray-600 hover:text-primary-600 transition-colors"
                        title="Download audio"
                      >
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </button>
                      
                      {playingMessageId === message.id && (
                        <div className="flex items-center space-x-1 text-xs text-primary-600">
                          <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
                          <span>Speaking...</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatTimestamp(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 text-white flex items-center justify-center">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-white border border-gray-200 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex space-x-2">
          <div className="flex-1">
            <TTSTextArea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Posez-moi n&apos;importe quelle question sur vos études..."
              rows={2}
              disabled={isLoading}
              showControls={true}
              autoSpeak={false}
              className="focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onKeyDown={handleKeyPress}
            />
          </div>
          <button
            onClick={sendMessage}
            disabled={isLoading || !newMessage.trim()}
            className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed self-start mt-2"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>

        {!apiKey && !import.meta.env.VITE_OPENAI_API_KEY && (
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              ⚠️ Veuillez définir votre clé API OpenAI dans les paramètres pour utiliser l&apos;assistant IA.
            </p>
          </div>
        )}

        {import.meta.env.VITE_OPENAI_API_KEY && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              ✅ Clé API OpenAI configurée - L&apos;assistant IA est prêt !
            </p>
          </div>
        )}

        {/* TTS Status */}
        {ttsSettings.enabled && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800 flex items-center">
              <Volume2 className="h-4 w-4 mr-2" />
              Synthèse vocale activée - Les réponses IA seront lues à voix haute
              {ttsSettings.autoPlay && ' automatiquement'}
            </p>
          </div>
        )}
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Key className="h-5 w-5 mr-2" />
              Paramètres API
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Clé API OpenAI
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Votre clé API est stockée localement et jamais partagée.
                </p>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium text-blue-900 mb-1">Comment obtenir votre clé API :</h4>
                <ol className="text-xs text-blue-800 space-y-1">
                  <li>1. Allez sur platform.openai.com</li>
                  <li>2. Inscrivez-vous ou connectez-vous</li>
                  <li>3. Naviguez vers la section Clés API</li>
                  <li>4. Créez une nouvelle clé secrète</li>
                  <li>5. Copiez et collez-la ici</li>
                </ol>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button onClick={saveApiKey} className="btn-primary flex-1">
                Sauvegarder la Clé API
              </button>
              <button 
                onClick={() => setShowSettings(false)}
                className="btn-secondary flex-1"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TTS Settings Modal */}
      <TTSSettings 
        isOpen={showTTSSettings}
        onClose={() => setShowTTSSettings(false)}
        onSettingsChange={handleTTSSettingsChange}
      />
    </div>
  )
}

export default Chat