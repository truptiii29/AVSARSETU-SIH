import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

interface Recommendation {
  internship_id: string
  title: string
  match_score: number
}

const RecommendationsPage: React.FC = () => {
  const [skills, setSkills] = useState('')
  const [interests, setInterests] = useState('')
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGetRecommendations = async () => {
    if (!skills.trim() && !interests.trim()) {
      setError('Please enter your skills or interests')
      return
    }

    setIsLoading(true)
    setError('')
    setRecommendations([])

    // Simulate haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(100)
    }

    try {
      // Call our backend recommendation API
      const response = await fetch('/api/recommend/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          skills: skills,
          interests: interests,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get recommendations')
      }

      const data = await response.json()

      if (data.status === 'success') {
        setRecommendations(data.recommendations)
      } else {
        setError('No recommendations found. Try different skills or interests.')
      }
    } catch (err) {
      console.error('Error:', err)
      setError('Unable to connect to recommendation service. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getMatchColor = (score: number) => {
    if (score >= 0.7) return 'from-green-400 to-green-600'
    if (score >= 0.5) return 'from-yellow-400 to-orange-500'
    return 'from-orange-400 to-red-500'
  }

  const getMatchLabel = (score: number) => {
    if (score >= 0.7) return 'Excellent Match'
    if (score >= 0.5) return 'Good Match'
    return 'Potential Match'
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Find Your Perfect Internship
          </h1>
          <p className="text-lg text-gray-600">
            Tell us about your skills and interests, and our AI will find the best internship matches for you!
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200 mb-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Skills
              </label>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g., Python, Machine Learning, SQL, React, JavaScript..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Interests
              </label>
              <textarea
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                placeholder="e.g., Data Science, Web Development, AI, Mobile Apps..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          <div className="text-center">
            <Button
              onClick={handleGetRecommendations}
              disabled={isLoading}
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
              size="lg"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  AI is analyzing your profile...
                </div>
              ) : (
                '🎯 Get AI Recommendations'
              )}
            </Button>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Your Personalized Internship Matches
            </h2>
            {recommendations.map((rec, index) => (
              <div
                key={rec.internship_id}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-orange-200 slide-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {rec.title}
                  </h3>
                  <div className={`px-4 py-2 rounded-full text-white text-sm font-medium bg-gradient-to-r ${getMatchColor(rec.match_score)}`}>
                    {getMatchLabel(rec.match_score)}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-gray-600">
                    Match Score: {(rec.match_score * 100).toFixed(1)}%
                  </div>
                  <Button
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                    onClick={() => {
                      if (navigator.vibrate) navigator.vibrate(50)
                      alert(`Applied to ${rec.title}! We'll notify you soon.`)
                    }}
                  >
                    Apply Now 🚀
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sample Data Info */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            💡 Sample Data Available
          </h3>
          <p className="text-blue-700 mb-4">
            Try these sample inputs to see the AI in action:
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white rounded-lg p-3">
              <strong>Skills:</strong> Python, Machine Learning, SQL<br/>
              <strong>Interests:</strong> Data Science, AI, NLP
            </div>
            <div className="bg-white rounded-lg p-3">
              <strong>Skills:</strong> React, Node.js, MongoDB<br/>
              <strong>Interests:</strong> Full-Stack Development, Startups
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecommendationsPage