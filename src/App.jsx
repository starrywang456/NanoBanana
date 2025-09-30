import React, { useState } from 'react'
import { Upload, Zap, Users, Star, ChevronRight } from 'lucide-react'
import { GoogleGenAI } from '@google/genai'
import './App.css'

function App() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState([])
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '')
  const [error, setError] = useState('')

  // 初始化 Gemini AI 客户端
  const initializeAI = () => {
    if (!apiKey) {
      throw new Error('请先设置 Gemini API 密钥')
    }
    return new GoogleGenAI({ apiKey })
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return
    
    setIsGenerating(true)
    setError('')
    
    try {
      const ai = initializeAI()
      
      // 构建完整的提示词，结合用户输入和图像编辑指令
      const fullPrompt = `Based on the uploaded image, ${prompt}. Please generate a high-quality, detailed image that follows this instruction while maintaining the essence of the original image.`
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image-preview",
        contents: fullPrompt,
      })
      
      // 处理响应并提取生成的图像
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const imageData = part.inlineData.data
          const imageUrl = `data:${part.inlineData.mimeType};base64,${imageData}`
          
          const newGeneratedImage = {
            id: Date.now(),
            url: imageUrl,
            prompt: prompt,
            timestamp: new Date().toLocaleString()
          }
          
          setGeneratedImages(prev => [newGeneratedImage, ...prev])
          break
        }
      }
    } catch (err) {
      console.error('生成图像时出错:', err)
      setError(err.message || '生成图像时出现错误，请检查 API 密钥或网络连接')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🍌</span>
            <span className="text-2xl font-bold text-white">Nano Banana</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-white hover:text-yellow-300 transition-colors">Features</a>
            <a href="#showcase" className="text-white hover:text-yellow-300 transition-colors">Showcase</a>
            <a href="#reviews" className="text-white hover:text-yellow-300 transition-colors">Reviews</a>
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition-colors">
              Try Now
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🍌 The AI model that outperforms Flux Kontext
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Transform any image with
              <span className="text-yellow-400"> simple text prompts</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Nano-banana's advanced model delivers consistent character editing and scene preservation 
              that surpasses Flux Kontext. Experience the future of AI image editing.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white">
              <Zap className="w-4 h-4 mr-2 text-yellow-400" />
              One-shot editing
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white">
              <Users className="w-4 h-4 mr-2 text-yellow-400" />
              Multi-image support
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white">
              <Star className="w-4 h-4 mr-2 text-yellow-400" />
              Natural language
            </div>
          </div>

          <button className="bg-yellow-400 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-2xl">
            Get Started
            <ChevronRight className="inline-block w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* AI Editor Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Try The AI Editor</h2>
            <p className="text-gray-300 text-lg">
              Experience the power of nano-banana's natural language image editing. 
              Transform any photo with simple text commands
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Upload Section */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Reference Image</h3>
                <div className="border-2 border-dashed border-gray-400 rounded-xl p-8 text-center hover:border-yellow-400 transition-colors">
                  {selectedImage ? (
                    <div className="relative">
                      <img src={selectedImage} alt="Uploaded" className="max-w-full h-48 object-contain mx-auto rounded-lg" />
                      <button 
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-400 mb-4">Add Image</p>
                      <p className="text-sm text-gray-500">Max 50MB</p>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* API Key Section */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-4">Gemini API Key</h3>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="输入您的 Gemini API 密钥..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                />
                <p className="text-sm text-gray-400 mt-2">
                  获取 API 密钥：<a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Google AI Studio</a>
                </p>
              </div>

              {/* Prompt Section */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Main Prompt</h3>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe how you want to transform your image..."
                  className="w-full h-32 bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-yellow-400 transition-colors"
                />
                
                {/* Error Display */}
                {error && (
                  <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm">
                    {error}
                  </div>
                )}
                
                <button
                  onClick={handleGenerate}
                  disabled={!selectedImage || !prompt || !apiKey || isGenerating}
                  className="w-full mt-4 bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    'Generate'
                  )}
                </button>
              </div>
            </div>

            {/* Output Gallery */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-white mb-4">Output Gallery</h3>
              {generatedImages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {generatedImages.map((image) => (
                    <div key={image.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <img 
                        src={image.url} 
                        alt="Generated" 
                        className="w-full h-48 object-cover rounded-lg mb-3"
                      />
                      <p className="text-sm text-gray-300 mb-2">Prompt: {image.prompt}</p>
                      <p className="text-xs text-gray-500">{image.timestamp}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white/5 rounded-xl p-8 text-center border border-white/10">
                  <p className="text-gray-400 mb-2">Your ultra-fast AI creations appear here instantly</p>
                  <p className="text-sm text-gray-500">Ready for instant generation</p>
                  <p className="text-sm text-gray-500">Enter your prompt and unleash the power</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Core Features</h2>
            <p className="text-xl text-gray-300">Why Choose Nano Banana?</p>
            <p className="text-gray-400 mt-2">
              Nano-banana is the most advanced AI image editor on LMArena. 
              Revolutionize your photo editing with natural language understanding
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Natural Language Editing",
                description: "Edit images using simple text prompts. Nano-banana AI understands complex instructions like GPT for images",
                icon: "💬"
              },
              {
                title: "Character Consistency",
                description: "Maintain perfect character details across edits. This model excels at preserving faces and identities",
                icon: "👤"
              },
              {
                title: "Scene Preservation",
                description: "Seamlessly blend edits with original backgrounds. Superior scene fusion compared to Flux Kontext",
                icon: "🎨"
              },
              {
                title: "One-Shot Editing",
                description: "Perfect results in a single attempt. Nano-banana solves one-shot image editing challenges effortlessly",
                icon: "⚡"
              },
              {
                title: "Multi-Image Context",
                description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows",
                icon: "📸"
              },
              {
                title: "AI UGC Creation",
                description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns",
                icon: "🌟"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-yellow-400/50 transition-all">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Showcase</h2>
            <p className="text-xl text-gray-300">Lightning-Fast AI Creations</p>
            <p className="text-gray-400 mt-2">See what Nano Banana generates in milliseconds</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Ultra-Fast Mountain Generation", subtitle: "Created in 0.8 seconds with Nano Banana's optimized neural engine" },
              { title: "Instant Garden Creation", subtitle: "Complex scene rendered in milliseconds using Nano Banana technology" },
              { title: "Real-time Beach Synthesis", subtitle: "Nano Banana delivers photorealistic results at lightning speed" },
              { title: "Rapid Aurora Generation", subtitle: "Advanced effects processed instantly with Nano Banana AI" }
            ].map((item, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-yellow-400/50 transition-all">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl h-40 mb-4 flex items-center justify-center">
                  <span className="text-white text-4xl">🎨</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-yellow-400 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105">
              Experience the power of Nano Banana yourself
            </button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">User Reviews</h2>
            <p className="text-xl text-gray-300">What creators are saying</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "AIArtistPro",
                role: "Digital Creator",
                review: "This editor completely changed my workflow. The character consistency is incredible - miles ahead of Flux Kontext!"
              },
              {
                name: "ContentCreator",
                role: "UGC Specialist",
                review: "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!"
              },
              {
                name: "PhotoEditor",
                role: "Professional Editor",
                review: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!"
              }
            ].map((review, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name[0]}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-white font-semibold">{review.name}</h4>
                    <p className="text-gray-400 text-sm">{review.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{review.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">FAQs</h2>
            <p className="text-xl text-gray-300">Frequently Asked Questions</p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What is Nano Banana?",
                answer: "It's a revolutionary AI image editing model that transforms photos using natural language prompts. This is currently the most powerful image editing model available, with exceptional consistency. It offers superior performance compared to Flux Kontext for consistent character editing and scene preservation."
              },
              {
                question: "How does it work?",
                answer: "Simply upload an image and describe your desired edits in natural language. The AI understands complex instructions like 'place the creature in a snowy mountain' or 'imagine the whole face and create it'. It processes your text prompt and generates perfectly edited images."
              },
              {
                question: "How is it better than Flux Kontext?",
                answer: "This model excels in character consistency, scene blending, and one-shot editing. Users report it 'completely destroys' Flux Kontext in preserving facial features and seamlessly integrating edits with backgrounds. It also supports multi-image context, making it ideal for creating consistent AI influencers."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-2xl">🍌</span>
            <span className="text-2xl font-bold text-white">Nano Banana</span>
          </div>
          <p className="text-gray-400 mb-4">
            Nanobanana.ai is an independent product and is not affiliate with Google or any of its brands
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 Nano Banana. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App