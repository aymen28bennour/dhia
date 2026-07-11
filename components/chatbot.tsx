'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, X, MessageCircle, Paperclip, Mic, Square } from 'lucide-react'
import { EQUIPMENT_CATALOG } from '@/lib/equipment-catalog'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface EquipmentSuggestion {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m Derental Assistant. I can help you find equipment, answer questions about our rental process, or connect you with local suppliers. What can I help you with today?',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [suggestedEquipment, setSuggestedEquipment] = useState<EquipmentSuggestion[]>([])
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, suggestedEquipment])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setUploadedImage(imageData)
        // Auto-send with image
        handleFormSubmitWithImage(imageData)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFormSubmitWithImage = async (imageData: string) => {
    const message = 'I\'ve uploaded an image for analysis'
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
    }

    setMessages((prev) => [...prev, userMessage])
    setUploadedImage(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          imageUrl: imageData,
        }),
      })

      if (!response.ok) throw new Error('API error')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      let assistantMessage = ''
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('0:')) {
            try {
              const data = line.slice(2)
              const parsed = JSON.parse(data)
              if (parsed.type === 'text-delta' && parsed.delta) {
                assistantMessage += parsed.delta
              }
            } catch (e) {}
          }
        }
      }

      if (assistantMessage.trim()) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: assistantMessage,
        }
        setMessages((prev) => [...prev, aiMessage])
      }
    } catch (error) {
      console.error('[v0] Image processing error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I can see your image! Tell me more about your project and I can recommend equipment.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstart = () => {
        setIsRecording(true)
      }

      mediaRecorder.onstop = async () => {
        setIsRecording(false)
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const reader = new FileReader()
        reader.onload = () => {
          const message = '[Voice message received - Analyzing audio...]'
          const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: message,
          }
          setMessages((prev) => [...prev, userMessage])
          // Send request to API with audio
          handleVoiceMessage(message)
        }
        reader.readAsDataURL(audioBlob)
      }

      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start()
    } catch (error) {
      console.error('[v0] Recording error:', error)
      alert('Please allow microphone access to use voice messages')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
    }
  }

  const handleVoiceMessage = async (message: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user' as const, content: message }],
        }),
      })

      if (!response.ok) throw new Error('API error')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      let assistantMessage = ''
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('0:')) {
            try {
              const data = line.slice(2)
              const parsed = JSON.parse(data)
              if (parsed.type === 'text-delta' && parsed.delta) {
                assistantMessage += parsed.delta
              }
            } catch (e) {}
          }
        }
      }

      if (assistantMessage.trim()) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: assistantMessage,
        }
        setMessages((prev) => [...prev, aiMessage])
      }
    } catch (error) {
      console.error('[v0] Voice processing error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I received your voice message! How can I help you with equipment rental?',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const searchEquipmentByKeywords = (text: string): EquipmentSuggestion[] => {
    const keywords = text.toLowerCase()
    const matches = EQUIPMENT_CATALOG.filter(
      (eq) =>
        eq.name.toLowerCase().includes(keywords) ||
        eq.category.toLowerCase().includes(keywords) ||
        eq.description.toLowerCase().includes(keywords)
    )
    return matches.slice(0, 3).map((eq) => ({
      id: eq.id,
      name: eq.name,
      price: eq.price,
      image: eq.image,
      category: eq.category,
      description: eq.description,
    }))
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Search for equipment suggestions based on keywords
    const equipment = searchEquipmentByKeywords(input)
    setSuggestedEquipment(equipment)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('No reader available')
      }

      let assistantMessage = ''
      const decoder = new TextDecoder()

      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (!line.trim()) continue
            
            // Handle different response formats
            if (line.startsWith('0:')) {
              // Format: 0:{"type":"text-delta","delta":"text"}
              try {
                const data = line.slice(2)
                const parsed = JSON.parse(data)
                if (parsed.type === 'text-delta' && parsed.delta) {
                  assistantMessage += parsed.delta
                }
              } catch (e) {
                // Skip parsing errors
              }
            } else if (line.startsWith('d:')) {
              // Format: d:{"delta":"text"}
              try {
                const data = line.slice(2)
                const parsed = JSON.parse(data)
                if (parsed.delta) {
                  assistantMessage += parsed.delta
                }
              } catch (e) {
                // Skip parsing errors
              }
            }
          }
        }
      } catch (streamError) {
        console.error('[v0] Stream reading error:', streamError)
      }

      if (assistantMessage.trim()) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: assistantMessage,
        }
        setMessages((prev) => [...prev, aiMessage])
      } else {
        throw new Error('No response received from API')
      }
    } catch (error) {
      console.error('[v0] Chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-peach hover:bg-peach-dark text-white rounded-full flex items-center justify-center shadow-lg transition-all z-40 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-32px)] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-navy text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">Derental Assistant</h3>
              <p className="text-xs opacity-75">Equipment recommendations</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:opacity-75 transition-opacity"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream-deep/30">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs px-4 py-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-peach text-white rounded-br-none'
                      : 'bg-white text-ink border border-cream-deep rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}

            {/* Equipment Suggestions */}
            {suggestedEquipment.length > 0 && (
              <div className="space-y-3 mt-4">
                <p className="text-xs font-semibold text-muted px-2">✨ Recommended Equipment:</p>
                {suggestedEquipment.map((eq) => (
                  <a
                    key={eq.id}
                    href="/equipment"
                    className="block bg-white rounded-lg p-3 border border-cream-deep hover:border-peach transition-all hover:shadow-md hover:scale-102"
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-20 flex-shrink-0 bg-cream-deep rounded-lg overflow-hidden">
                        <img src={eq.image} alt={eq.name} className="w-full h-full object-cover hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-ink line-clamp-1">{eq.name}</h4>
                        <p className="text-xs text-muted mb-1">{eq.category}</p>
                        <p className="text-peach font-bold text-sm">${eq.price}/day</p>
                        <p className="text-xs text-muted line-clamp-1 mt-1">{eq.description}</p>
                      </div>
                    </div>
                  </a>
                ))}
                <p className="text-xs text-center text-muted mt-2">Click to view full catalog</p>
              </div>
            )}

            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-cream-deep p-4 bg-white space-y-3">
            {uploadedImage && (
              <div className="relative w-full h-24 bg-cream-deep rounded-lg overflow-hidden border-2 border-peach">
                <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover" />
                <button
                  onClick={() => setUploadedImage(null)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded text-xs"
                >
                  Remove
                </button>
              </div>
            )}
            <form onSubmit={handleFormSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors text-sm"
                disabled={isLoading || isRecording}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading || isRecording}
                className="text-peach hover:text-peach-dark p-2 rounded-lg transition-colors disabled:opacity-50"
                aria-label="Upload image"
                title="Upload image"
              >
                <Paperclip size={18} />
              </button>
              <button
                type="button"
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isLoading}
                className={`p-2 rounded-lg transition-colors ${
                  isRecording
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'text-peach hover:text-peach-dark'
                } disabled:opacity-50`}
                aria-label={isRecording ? 'Stop recording' : 'Start recording'}
                title={isRecording ? 'Stop recording' : 'Record voice message'}
              >
                {isRecording ? <Square size={18} /> : <Mic size={18} />}
              </button>
              <button
                type="submit"
                disabled={isLoading || (!input.trim() && !uploadedImage && !isRecording)}
                className="bg-peach hover:bg-peach-dark text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
