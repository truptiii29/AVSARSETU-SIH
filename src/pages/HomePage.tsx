import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleGetStarted = () => {
    setIsLoading(true)
    // Simulate haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(50)
    }

    setTimeout(() => {
      navigate('/recommendations')
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8 slide-in">
        <div className="mb-4">
          <div className="inline-block p-4 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full mb-4">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
            </svg>
          </div>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
          अवसरसेतु
        </h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          AvsarSetu
        </h2>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl">
          Rural Internship Portal for Indian Students
        </p>
        <p className="text-md text-gray-500 mb-8 max-w-xl">
          Find perfect internships with AI-powered recommendations designed for rural Indian students.
          Local opportunities, skill development, and career growth.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-200 slide-in" style={{animationDelay: '0.1s'}}>
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">AI-Powered Matching</h3>
          <p className="text-gray-600">Get personalized internship recommendations based on your skills and interests using advanced machine learning.</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-200 slide-in" style={{animationDelay: '0.2s'}}>
          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Local Opportunities</h3>
          <p className="text-gray-600">Discover internships in your region with companies that understand local culture and opportunities.</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-green-200 slide-in" style={{animationDelay: '0.3s'}}>
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Skill Development</h3>
          <p className="text-gray-600">Get upskilling recommendations when no perfect matches are found, helping you grow your career.</p>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="text-center slide-in" style={{animationDelay: '0.4s'}}>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
          <Button
            onClick={handleGetStarted}
            disabled={isLoading}
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95 haptic-feedback"
            size="lg"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Finding Your Perfect Match...
              </div>
            ) : (
              'Try AI Recommendations 🚀'
            )}
          </Button>
          <Button
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
            size="lg"
          >
            Login / Register
          </Button>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Join 1000+ rural students who found their dream internships
        </p>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>© 2025 AvsarSetu - Empowering Rural India Through Technology</p>
      </div>
    </div>
  )
}

export default HomePage