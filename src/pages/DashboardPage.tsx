import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

const DashboardPage = () => {
  const [user, setUser] = useState<any>(null)
  const [analytics, setAnalytics] = useState<any>(null)
  const [badges, setBadges] = useState<any[]>([])
  const [leaderboard, setLeaderboard] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      navigate('/auth')
      return
    }

    setUser(JSON.parse(userData))
    fetchDashboardData()
  }, [navigate])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')

      // Fetch analytics
      const analyticsResponse = await fetch('/api/analytics/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const analyticsData = await analyticsResponse.json()
      setAnalytics(analyticsData)

      // Fetch badges
      const badgesResponse = await fetch('/api/badges', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const badgesData = await badgesResponse.json()
      setBadges(badgesData)

      // Fetch leaderboard
      const leaderboardResponse = await fetch('/api/leaderboard')
      const leaderboardData = await leaderboardResponse.json()
      setLeaderboard(leaderboardData)

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/auth')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-orange-600">AvsarSetu Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <Button onClick={handleLogout} variant="outline">Logout</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-4 flex-wrap gap-2">
            <Button onClick={() => navigate('/internships')} className="bg-orange-600 hover:bg-orange-700">
              Find Internships
            </Button>
            <Button onClick={() => navigate('/applications')} variant="outline">
              My Applications
            </Button>
            <Button onClick={() => navigate('/chat')} variant="outline">
              AI Chat
            </Button>
            <Button onClick={() => navigate('/verify-aadhaar')} variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
              🔒 Verify Aadhaar
            </Button>
            <Button onClick={() => navigate('/profile')} variant="outline">
              Profile
            </Button>
          </nav>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Applications</h3>
            <p className="text-3xl font-bold text-orange-600">{analytics?.totalApplications || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Accepted Applications</h3>
            <p className="text-3xl font-bold text-green-600">{analytics?.acceptedApplications || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Points Earned</h3>
            <p className="text-3xl font-bold text-blue-600">{analytics?.points || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Current Level</h3>
            <p className="text-3xl font-bold text-purple-600">{analytics?.level || 1}</p>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Badges</h2>
          {badges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((badge, index) => (
                <div key={index} className="border rounded-lg p-4 text-center">
                  <div className="text-2xl mb-2">🏆</div>
                  <h3 className="font-semibold text-gray-800">{badge.title}</h3>
                  <p className="text-sm text-gray-600">{badge.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Earned: {new Date(badge.earnedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No badges earned yet. Start applying to internships to earn your first badge!</p>
          )}
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Leaderboard</h2>
          <div className="space-y-2">
            {leaderboard.slice(0, 10).map((user, index) => (
              <div key={user._id} className="flex items-center justify-between p-3 border rounded">
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-lg w-8 text-center">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </span>
                  <span className="font-medium">{user.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-orange-600">{user.points} pts</span>
                  <span className="text-sm text-gray-500 ml-2">Level {user.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage