// 'use client'

// import { useState } from 'react'
// import { Bot, Send, MessageCircle, Lightbulb, BookOpen, HelpCircle, Leaf, CloudRain, Bug, Droplets } from 'lucide-react'
// import Sidebar from '../components/Sidebar'
// import Navbar from '../components/Navbar'

// export default function SmartAssistant() {
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//       const [message, setMessage] = useState('')
//   const [messages, setMessages] = useState([
//     {
//       type: 'bot',
//       content: 'Hello! I\'m your FarmTech Pro AI Assistant powered by Google Gemini. Ask me anything about farming, technology, science, business, or any other topic!',
//       time: '10:00 AM'
//     }
//   ])
//   const [isTyping, setIsTyping] = useState(false)

//   const quickActions = [
//     { icon: <Leaf className="h-5 w-5" />, text: 'How to grow wheat?', color: 'green' },
//     { icon: <CloudRain className="h-5 w-5" />, text: 'What is climate change?', color: 'blue' },
//     { icon: <Bug className="h-5 w-5" />, text: 'Explain photosynthesis', color: 'red' },
//     { icon: <Droplets className="h-5 w-5" />, text: 'How does irrigation work?', color: 'cyan' },
//     { icon: <Lightbulb className="h-5 w-5" />, text: 'Latest farming technology', color: 'yellow' },
//     { icon: <BookOpen className="h-5 w-5" />, text: 'Business planning tips', color: 'purple' },
//     { icon: <MessageCircle className="h-5 w-5" />, text: 'Sustainable agriculture', color: 'indigo' },
//     { icon: <HelpCircle className="h-5 w-5" />, text: 'Calculate farm area', color: 'pink' }
//   ]

//   const getAIResponse = async (question: string): Promise<string> => {
//     try {
//       console.log('Calling Gemini API with question:', question)
      
//       const response = await fetch('/api/gemini', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ question })
//       })
      
//       const data = await response.json()
//       console.log('API Response:', data)
      
//       if (data.success && data.response) {
//         return data.response
//       } else {
//         return data.response || 'I apologize, but I could not generate a response. Please try again.'
//       }
      
//     } catch (error) {
//       console.error('API call failed:', error)
//       return 'I apologize, but I\'m having trouble connecting to my AI service. Please check your internet connection and try again.'
//     }
//   }

//   const handleSendMessage = async () => {
//     if (!message.trim()) return

//     const userMessage = message.trim()
//     const newMessages = [
//       ...messages,
//       { type: 'user', content: userMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
//     ]

//     setMessages(newMessages)
//     setMessage('')
    
//     setIsTyping(true)

//     try {
//       const aiResponse = await getAIResponse(userMessage)
//       setMessages([
//         ...newMessages,
//         { 
//           type: 'bot', 
//           content: aiResponse, 
//           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
//         }
//       ])
//     } catch (error) {
//       setMessages([
//         ...newMessages,
//         { 
//           type: 'bot', 
//           content: 'I apologize, but I\'m having trouble right now. Please try again in a moment.', 
//           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
//         }
//       ])
//     } finally {
//       setIsTyping(false)
//     }
//   }

//   const handleQuickAction = (actionText: string) => {
//     setMessage(actionText)
//   }

//   const getColorClasses = (color: string) => {
//     const colorMap = {
//       green: 'bg-green-100 text-green-700',
//       blue: 'bg-blue-100 text-blue-700',
//       red: 'bg-red-100 text-red-700',
//       cyan: 'bg-cyan-100 text-cyan-700',
//       yellow: 'bg-yellow-100 text-yellow-700',
//       purple: 'bg-purple-100 text-purple-700',
//       indigo: 'bg-indigo-100 text-indigo-700',
//       pink: 'bg-pink-100 text-pink-700'
//     }
//     return colorMap[color as keyof typeof colorMap] || 'bg-gray-100 text-gray-700'
//   }

//   return (
//     <div className="flex h-screen bg-gray-50">
//       <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
//         <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
//           <div className="min-h-full flex flex-col space-y-6">
//             <div className="flex items-center justify-between">
//               <h1 className="text-2xl font-bold text-gray-800">Smart Farming Assistant</h1>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//                 <span className="text-sm text-gray-600">AI Online</span>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
//               {quickActions.map((action, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleQuickAction(action.text)}
//                   className="p-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 text-left group"
//                 >
//                   <div className={`rounded-full p-2 w-fit mb-2 ${getColorClasses(action.color)} group-hover:scale-110 transition-transform`}>
//                     {action.icon}
//                   </div>
//                   <p className="text-xs font-medium text-gray-800 leading-tight">{action.text}</p>
//                 </button>
//               ))}
//             </div>

//             <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col" style={{ minHeight: '500px' }}>
//               <div className="p-4 border-b border-gray-200 flex items-center">
//                 <div className="rounded-full bg-emerald-100 p-2 mr-3">
//                   <Bot className="h-5 w-5 text-emerald-700" />
//                 </div>
//                 <div>
//                   <h2 className="font-semibold text-gray-800">Gemini AI Assistant</h2>
//                   <p className="text-sm text-gray-600">Powered by Google Gemini • All Topics</p>
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: '400px' }}>
//                 {messages.map((msg, index) => (
//                   <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
//                     <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
//                       msg.type === 'user' 
//                         ? 'bg-emerald-600 text-gray-800' 
//                         : 'bg-gray-100 text-gray-800'
//                     }`}>
//                       <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
//                       <p className={`text-xs mt-2 ${
//                         msg.type === 'user' ? 'text-emerald-100' : 'text-gray-500'
//                       }`}>
//                         {msg.time}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
                
//                 {isTyping && (
//                   <div className="flex justify-start">
//                     <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-lg">
//                       <div className="flex items-center space-x-1">
//                         <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
//                         <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
//                         <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               <div className="p-4 border-t border-gray-200">
//                 <div className="flex space-x-2">
//                   <input
//                     type="text"
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
//                     placeholder="Ask me anything about farming or any other topic..."
//                     className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
//                     disabled={isTyping}
//                   />
//                   <button
//                     onClick={handleSendMessage}
//                     disabled={isTyping || !message.trim()}
//                     className="btn-primary px-4 py-2 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     <Send className="h-4 w-4" />
//                   </button>
//                 </div>
//                 <div className="mt-2 text-xs text-gray-500">
//                   Try asking: "How to plant rice?", "Explain quantum physics", "Business plan template"
//                 </div>
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }


'use client'

import { useState, useEffect, useRef } from 'react'
import { Bot, Send, MessageCircle, Lightbulb, BookOpen, HelpCircle, Leaf, CloudRain, Bug, Droplets } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function SmartAssistant() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "Hello! I'm your FarmTech Pro AI Assistant powered by Google Gemini. Ask me anything about farming, technology, science, business, or any other topic!",
      time: '10:00 AM'
    }
  ])

  // Create a Reference for the chat window
  const chatContainerRef = useRef<HTMLDivElement>(null)

  // --- Auto-Scroll Logic ---
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [messages, isTyping])

  const quickActions = [
    { icon: <Leaf className="h-5 w-5" />, text: 'How to grow wheat?', color: 'green' },
    { icon: <CloudRain className="h-5 w-5" />, text: 'What is climate change?', color: 'blue' },
    { icon: <Bug className="h-5 w-5" />, text: 'Explain photosynthesis', color: 'red' },
    { icon: <Droplets className="h-5 w-5" />, text: 'How does irrigation work?', color: 'cyan' },
    { icon: <Lightbulb className="h-5 w-5" />, text: 'Latest farming technology', color: 'yellow' },
    { icon: <BookOpen className="h-5 w-5" />, text: 'Business planning tips', color: 'purple' },
    { icon: <MessageCircle className="h-5 w-5" />, text: 'Sustainable agriculture', color: 'indigo' },
    { icon: <HelpCircle className="h-5 w-5" />, text: 'Calculate farm area', color: 'pink' }
  ]

  const getAIResponse = async (question: string): Promise<string> => {
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      
      const data = await response.json()
      
      if (data.success && data.response) {
        return data.response
      } else {
        return data.response || 'I apologize, but I could not generate a response.'
      }
    } catch (error) {
      return "I'm having trouble connecting to the AI service. Please check your internet."
    }
  }

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || message
    if (!textToSend.trim()) return

    const userMsg = {
      type: 'user',
      content: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMsg])
    if (!customMessage) setMessage('')
    setIsTyping(true)

    const aiResponse = await getAIResponse(textToSend)
    
    setMessages(prev => [
      ...prev,
      { 
        type: 'bot', 
        content: aiResponse, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }
    ])
    setIsTyping(false)
  }

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      green: 'bg-green-100 text-green-700',
      blue: 'bg-blue-100 text-blue-700',
      red: 'bg-red-100 text-red-700',
      cyan: 'bg-cyan-100 text-cyan-700',
      yellow: 'bg-yellow-100 text-yellow-700',
      purple: 'bg-purple-100 text-purple-700',
      indigo: 'bg-indigo-100 text-indigo-700',
      pink: 'bg-pink-100 text-pink-700'
    }
    return colorMap[color] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuButtonClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-6xl mx-auto flex flex-col h-full space-y-6">
            
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Smart Farming Assistant</h1>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">AI Online</span>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(action.text)}
                  className="p-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all text-left group"
                >
                  <div className={`rounded-full p-2 w-fit mb-2 ${getColorClasses(action.color)} group-hover:scale-110 transition-transform`}>
                    {action.icon}
                  </div>
                  <p className="text-xs font-medium text-gray-800 leading-tight">{action.text}</p>
                </button>
              ))}
            </div>

            {/* Chat Window */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col min-h-[500px]">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="rounded-full bg-emerald-100 p-2 mr-3">
                    <Bot className="h-5 w-5 text-emerald-700" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-800">Gemini AI Assistant</h2>
                    <p className="text-xs text-gray-500">Fast & Knowledgeable</p>
                  </div>
                </div>
              </div>

              {/* Message Area with Ref for Auto-Scroll */}
              <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-6 space-y-6"
              >
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                      msg.type === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      <p className={`text-[10px] mt-2 opacity-70 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 px-4 py-4 rounded-2xl rounded-tl-none">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    disabled={isTyping}
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={isTyping || !message.trim()}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}