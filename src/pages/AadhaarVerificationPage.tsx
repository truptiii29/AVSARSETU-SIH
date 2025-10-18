import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

const AadhaarVerificationPage: React.FC = () => {
  const [step, setStep] = useState<'input' | 'otp' | 'success'>('input')
  const [aadhaarNumber, setAadhaarNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [testOTP, setTestOTP] = useState('') // For displaying test OTP
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isVerified, setIsVerified] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if already verified
    checkVerificationStatus()
  }, [])

  const checkVerificationStatus = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        navigate('/auth')
        return
      }

      const response = await fetch('/api/auth/aadhaar/status', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        if (data.aadhaarVerified) {
          setIsVerified(true)
          setStep('success')
        }
      }
    } catch (err) {
      console.error('Error checking verification status:', err)
    }
  }

  const handleSendOTP = async () => {
    // Validate Aadhaar format
    if (!/^\d{12}$/.test(aadhaarNumber)) {
      setError('Please enter a valid 12-digit Aadhaar number')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        navigate('/auth')
        return
      }

      const response = await fetch('/api/auth/aadhaar/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ aadhaarNumber })
      })

      const data = await response.json()

      if (response.ok) {
        setTestOTP(data.testOTP) // For testing - remove in production
        setStep('otp')
        setError('')
      } else {
        setError(data.error || 'Failed to send OTP')
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        navigate('/auth')
        return
      }

      const response = await fetch('/api/auth/aadhaar/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ aadhaarNumber, otp })
      })

      const data = await response.json()

      if (response.ok) {
        setStep('success')
        setError('')
      } else {
        setError(data.error || 'Invalid OTP')
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const formatAadhaar = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '')
    // Limit to 12 digits
    const limited = digits.slice(0, 12)
    // Format as XXXX XXXX XXXX
    return limited.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '') // Remove non-digits
    setAadhaarNumber(value)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 p-4">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-4 rounded-full">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Aadhaar Verification
          </h1>
          <p className="text-gray-600">
            Verify your identity and earn 50 bonus points!
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step === 'input' ? 'bg-orange-500 text-white' : 'bg-green-500 text-white'}`}>
              {step === 'input' ? '1' : '✓'}
            </div>
            <div className={`h-1 w-20 ${step !== 'input' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step === 'otp' ? 'bg-orange-500 text-white' : step === 'success' ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
              {step === 'success' ? '✓' : '2'}
            </div>
            <div className={`h-1 w-20 ${step === 'success' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step === 'success' ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
              {step === 'success' ? '✓' : '3'}
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200">
          {/* Step 1: Enter Aadhaar */}
          {step === 'input' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Enter Your Aadhaar Number</h2>
                <p className="text-gray-600 mb-6">We'll send an OTP to your registered mobile number</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Aadhaar Number
                    </label>
                    <input
                      type="text"
                      value={formatAadhaar(aadhaarNumber)}
                      onChange={handleAadhaarChange}
                      placeholder="XXXX XXXX XXXX"
                      maxLength={14} // 12 digits + 2 spaces
                      className="w-full p-4 text-2xl text-center font-mono border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent tracking-widest"
                    />
                    <p className="text-sm text-gray-500 mt-2">Enter your 12-digit Aadhaar number</p>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-600">{error}</p>
                    </div>
                  )}

                  <Button
                    onClick={handleSendOTP}
                    disabled={isLoading || aadhaarNumber.length !== 12}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-4 rounded-lg text-lg"
                    size="lg"
                  >
                    {isLoading ? 'Sending OTP...' : 'Send OTP'}
                  </Button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-blue-900">Important</h3>
                    <p className="text-sm text-blue-800 mt-1">
                      Your Aadhaar information is encrypted and stored securely. We use it only for identity verification purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Enter OTP */}
          {step === 'otp' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Enter OTP</h2>
                <p className="text-gray-600 mb-6">
                  We've sent a 6-digit OTP to your registered mobile number ending with ****
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      One-Time Password
                    </label>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="000000"
                      maxLength={6}
                      className="w-full p-4 text-3xl text-center font-mono border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent tracking-widest"
                    />
                  </div>

                  {/* Test OTP Display - Remove in production */}
                  {testOTP && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-yellow-800 text-sm">
                        <strong>Test Mode:</strong> Use this OTP: <span className="font-mono text-lg font-bold">{testOTP}</span>
                      </p>
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-600">{error}</p>
                    </div>
                  )}

                  <Button
                    onClick={handleVerifyOTP}
                    disabled={isLoading || otp.length !== 6}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-4 rounded-lg text-lg"
                    size="lg"
                  >
                    {isLoading ? 'Verifying...' : 'Verify OTP'}
                  </Button>

                  <button
                    onClick={() => setStep('input')}
                    className="w-full text-orange-600 hover:text-orange-700 font-medium py-2"
                  >
                    ← Back to Aadhaar Input
                  </button>

                  <button
                    onClick={handleSendOTP}
                    disabled={isLoading}
                    className="w-full text-gray-600 hover:text-gray-700 text-sm py-2"
                  >
                    Didn't receive OTP? Resend
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step === 'success' && (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="bg-green-100 p-6 rounded-full">
                  <svg className="w-20 h-20 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Aadhaar Verified Successfully!
                </h2>
                <p className="text-gray-600 text-lg mb-4">
                  Your identity has been verified
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 inline-block">
                  <p className="text-green-800 font-semibold text-lg">
                    🎉 You earned 50 bonus points!
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-6">
                <Button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold py-4 rounded-lg text-lg"
                  size="lg"
                >
                  Go to Dashboard
                </Button>
                <Button
                  onClick={() => navigate('/profile')}
                  variant="outline"
                  className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-semibold py-4 rounded-lg text-lg"
                  size="lg"
                >
                  View Profile
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>🔒 Your data is encrypted and secure</p>
        </div>
      </div>
    </div>
  )
}

export default AadhaarVerificationPage
