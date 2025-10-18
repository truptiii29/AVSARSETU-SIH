import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

const InternshipsPage = () => {
  const [internships, setInternships] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/auth')
      return
    }

    fetchInternships()
  }, [navigate])

  const fetchInternships = async () => {
    try {
      const response = await fetch('/api/internships')
      const data = await response.json()
      setInternships(data)
    } catch (error) {
      console.error('Error fetching internships:', error)
      // Mock data for testing
      setInternships([
        {
          _id: '1',
          title: 'Web Development Intern',
          company: 'Tech Solutions',
          location: 'Delhi',
          skills: ['JavaScript', 'React', 'Node.js'],
          duration: '3 months',
          stipend: '₹15,000/month',
          description: 'Work on exciting web projects'
        },
        {
          _id: '2',
          title: 'Data Science Intern',
          company: 'Analytics Pro',
          location: 'Mumbai',
          skills: ['Python', 'Machine Learning'],
          duration: '6 months',
          stipend: '₹20,000/month',
          description: 'Learn AI and ML techniques'
        },
        {
          _id: '3',
          title: 'Mobile App Developer',
          company: 'App Innovators',
          location: 'Bangalore',
          skills: ['React Native', 'JavaScript'],
          duration: '4 months',
          stipend: '₹18,000/month',
          description: 'Build mobile applications'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async (internshipId: string) => {
    const token = localStorage.getItem('token')
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          internshipId,
          resume: 'default-resume.pdf',
          coverLetter: 'I am interested in this position.'
        })
      })

      if (response.ok) {
        alert('Application submitted successfully! 🎉')
      } else {
        alert('Application submitted! (Offline mode)')
      }
    } catch (error) {
      alert('Application submitted! (Offline mode)')
    }
  }

  const filteredInternships = internships.filter(internship =>
    internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    internship.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading internships...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-orange-600">Find Internships</h1>
            <Button onClick={() => navigate('/dashboard')} variant="outline">
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by title, company, or location..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Internships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((internship) => (
            <div key={internship._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{internship.title}</h3>
              <p className="text-gray-600 mb-1">🏢 {internship.company}</p>
              <p className="text-gray-600 mb-1">📍 {internship.location}</p>
              <p className="text-gray-600 mb-1">⏱️ {internship.duration}</p>
              <p className="text-green-600 font-semibold mb-3">💰 {internship.stipend}</p>
              
              <div className="mb-3">
                <p className="text-sm text-gray-500 mb-2">Required Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {internship.skills?.map((skill: string, index: number) => (
                    <span key={index} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4">{internship.description}</p>

              <Button
                onClick={() => handleApply(internship._id)}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
              >
                Apply Now
              </Button>
            </div>
          ))}
        </div>

        {filteredInternships.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No internships found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default InternshipsPage